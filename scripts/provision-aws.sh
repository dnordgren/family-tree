#!/usr/bin/env bash
# Idempotent AWS CLI provisioning for https://tree.nordg.ren
# Architecture: Private S3 bucket + CloudFront (OAC) + ACM TLS (us-east-1) + Cloudflare DNS (gray cloud)
#
# Usage:
#   AWS_PROFILE=<your-profile> bash scripts/provision-aws.sh
#   (or with default credentials for arn:aws:iam::354450307824:user/derek)

set -euo pipefail

EXPECTED_ACCOUNT="354450307824"
export AWS_PROFILE="${AWS_PROFILE:-thenorthfork-derek}"
DOMAIN="tree.nordg.ren"
BUCKET="${BUCKET_NAME:-tree-nordg-ren}"
REGION="${AWS_REGION:-us-east-1}"
OAC_NAME="tree-nordg-ren-oac"
HEADERS_POLICY_NAME="tree-nordg-ren-noindex"
STATE_FILE=".aws-deploy.json"

echo "==> Checking AWS identity..."
IDENTITY=$(aws sts get-caller-identity --output json)
ACCOUNT=$(node -e "console.log(JSON.parse(process.argv[1]).Account)" "$IDENTITY")
ARN=$(node -e "console.log(JSON.parse(process.argv[1]).Arn)" "$IDENTITY")
echo "    Signed in as: $ARN (Account: $ACCOUNT)"

if [[ "$ACCOUNT" != "$EXPECTED_ACCOUNT" ]]; then
  echo "ERROR: Expected AWS account $EXPECTED_ACCOUNT, got $ACCOUNT." >&2
  echo "       Set AWS_PROFILE or log in as arn:aws:iam::$EXPECTED_ACCOUNT:user/derek." >&2
  exit 1
fi

echo "==> Step 1: Private S3 bucket ($BUCKET in $REGION)..."
if aws s3api head-bucket --bucket "$BUCKET" 2>/dev/null; then
  echo "    Bucket already exists."
else
  if [[ "$REGION" == "us-east-1" ]]; then
    aws s3api create-bucket --bucket "$BUCKET" --region "$REGION" >/dev/null
  else
    aws s3api create-bucket --bucket "$BUCKET" --region "$REGION" \
      --create-bucket-configuration LocationConstraint="$REGION" >/dev/null
  fi
  echo "    Created bucket $BUCKET."
fi

aws s3api put-public-access-block --bucket "$BUCKET" \
  --public-access-block-configuration \
  "BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true"

aws s3api put-bucket-versioning --bucket "$BUCKET" \
  --versioning-configuration Status=Enabled

echo "==> Step 2: ACM TLS certificate in us-east-1 for $DOMAIN..."
CERT_ARN=$(aws acm list-certificates --region us-east-1 --output json | node -e "
  const d = JSON.parse(require('fs').readFileSync(0,'utf8'));
  const m = (d.CertificateSummaryList || []).find(c => c.DomainName === '$DOMAIN' && ['ISSUED','PENDING_VALIDATION'].includes(c.Status));
  console.log(m ? m.CertificateArn : '');
")

if [[ -z "$CERT_ARN" ]]; then
  CERT_ARN=$(aws acm request-certificate \
    --region us-east-1 \
    --domain-name "$DOMAIN" \
    --validation-method DNS \
    --query CertificateArn --output text)
  echo "    Requested new certificate: $CERT_ARN"
  sleep 4
else
  echo "    Found existing certificate: $CERT_ARN"
fi

CERT_JSON=$(aws acm describe-certificate --region us-east-1 --certificate-arn "$CERT_ARN" --output json)
CERT_STATUS=$(node -e "console.log(JSON.parse(process.argv[1]).Certificate.Status)" "$CERT_JSON")
echo "    Certificate status: $CERT_STATUS"

if [[ "$CERT_STATUS" != "ISSUED" ]]; then
  echo ""
  echo "ACTION REQUIRED IN CLOUDFLARE DNS (nordg.ren):"
  echo "Add this DNS-only (gray cloud / Proxy OFF) CNAME record to validate TLS:"
  node -e "
    const c = JSON.parse(process.argv[1]).Certificate;
    for (const opt of c.DomainValidationOptions || []) {
      const rr = opt.ResourceRecord;
      if (rr) {
        console.log('  Type:  CNAME');
        console.log('  Name:  ' + rr.Name.replace(/\.$/, ''));
        console.log('  Value: ' + rr.Value.replace(/\.$/, ''));
        console.log('  Proxy: DNS only (gray cloud)');
      }
    }
  " "$CERT_JSON"
  echo ""
  echo "Once added, wait ~1-2 minutes for ACM validation and re-run: npm run provision"
  exit 0
fi

echo "==> Step 3: CloudFront Origin Access Control ($OAC_NAME)..."
OAC_ID=$(aws cloudfront list-origin-access-controls --output json | node -e "
  const d = JSON.parse(require('fs').readFileSync(0,'utf8'));
  const m = (d.OriginAccessControlList?.Items || []).find(x => x.Name === '$OAC_NAME');
  console.log(m ? m.Id : '');
")

if [[ -z "$OAC_ID" ]]; then
  OAC_ID=$(aws cloudfront create-origin-access-control \
    --origin-access-control-config \
    "Name=$OAC_NAME,Description=OAC for $DOMAIN,SigningProtocol=sigv4,SigningBehavior=always,OriginAccessControlOriginType=s3" \
    --query OriginAccessControl.Id --output text)
  echo "    Created OAC: $OAC_ID"
else
  echo "    Found existing OAC: $OAC_ID"
fi

echo "==> Step 4: CloudFront Response Headers Policy ($HEADERS_POLICY_NAME)..."
RH_POLICY_ID=$(aws cloudfront list-response-headers-policies --type custom --output json | node -e "
  const d = JSON.parse(require('fs').readFileSync(0,'utf8'));
  const m = (d.ResponseHeadersPolicyList?.Items || []).find(x => x.ResponseHeadersPolicy?.ResponseHeadersPolicyConfig?.Name === '$HEADERS_POLICY_NAME');
  console.log(m ? m.ResponseHeadersPolicy.Id : '');
")

if [[ -z "$RH_POLICY_ID" ]]; then
  RH_TMP=$(mktemp)
  cat > "$RH_TMP" <<JSON
{
  "Name": "$HEADERS_POLICY_NAME",
  "Comment": "Inject X-Robots-Tag noindex for $DOMAIN",
  "CustomHeadersConfig": {
    "Quantity": 1,
    "Items": [
      {
        "Header": "X-Robots-Tag",
        "Value": "noindex, nofollow, noarchive",
        "Override": true
      }
    ]
  },
  "SecurityHeadersConfig": {
    "ContentTypeOptions": { "Override": true },
    "FrameOptions": { "FrameOption": "DENY", "Override": true },
    "ReferrerPolicy": { "ReferrerPolicy": "strict-origin-when-cross-origin", "Override": true },
    "StrictTransportSecurity": { "AccessControlMaxAgeSec": 31536000, "IncludeSubdomains": false, "Override": true }
  }
}
JSON
  RH_POLICY_ID=$(aws cloudfront create-response-headers-policy \
    --response-headers-policy-config "file://$RH_TMP" \
    --query ResponseHeadersPolicy.Id --output text)
  rm -f "$RH_TMP"
  echo "    Created Response Headers Policy: $RH_POLICY_ID"
else
  echo "    Found existing Response Headers Policy: $RH_POLICY_ID"
fi

echo "==> Step 5: CloudFront Distribution for $DOMAIN..."
DIST_INFO=$(aws cloudfront list-distributions --output json | node -e "
  const d = JSON.parse(require('fs').readFileSync(0,'utf8'));
  const m = (d.DistributionList?.Items || []).find(x => (x.Aliases?.Items || []).includes('$DOMAIN'));
  console.log(m ? JSON.stringify({ id: m.Id, domain: m.DomainName, arn: m.ARN }) : '');
")

if [[ -z "$DIST_INFO" ]]; then
  DIST_TMP=$(mktemp)
  CALLER_REF="tree-nordg-ren-$(date +%s)"
  S3_ORIGIN_DOMAIN="${BUCKET}.s3.${REGION}.amazonaws.com"
  cat > "$DIST_TMP" <<JSON
{
  "CallerReference": "$CALLER_REF",
  "Aliases": { "Quantity": 1, "Items": ["$DOMAIN"] },
  "DefaultRootObject": "index.html",
  "Comment": "Nordgren Family Tree ($DOMAIN)",
  "Enabled": true,
  "HttpVersion": "http2and3",
  "IsIPV6Enabled": true,
  "PriceClass": "PriceClass_100",
  "Origins": {
    "Quantity": 1,
    "Items": [
      {
        "Id": "s3-$BUCKET",
        "DomainName": "$S3_ORIGIN_DOMAIN",
        "OriginPath": "",
        "S3OriginConfig": { "OriginAccessIdentity": "" },
        "OriginAccessControlId": "$OAC_ID"
      }
    ]
  },
  "DefaultCacheBehavior": {
    "TargetOriginId": "s3-$BUCKET",
    "ViewerProtocolPolicy": "redirect-to-https",
    "AllowedMethods": {
      "Quantity": 2,
      "Items": ["GET", "HEAD"],
      "CachedMethods": { "Quantity": 2, "Items": ["GET", "HEAD"] }
    },
    "Compress": true,
    "CachePolicyId": "658327ea-f89d-4fab-a63d-7e88639e58f6",
    "ResponseHeadersPolicyId": "$RH_POLICY_ID"
  },
  "ViewerCertificate": {
    "ACMCertificateArn": "$CERT_ARN",
    "SSLSupportMethod": "sni-only",
    "MinimumProtocolVersion": "TLSv1.2_2021"
  }
}
JSON
  CREATED=$(aws cloudfront create-distribution --distribution-config "file://$DIST_TMP" --output json)
  rm -f "$DIST_TMP"
  DIST_INFO=$(node -e "
    const d = JSON.parse(process.argv[1]).Distribution;
    console.log(JSON.stringify({ id: d.Id, domain: d.DomainName, arn: d.ARN }));
  " "$CREATED")
  echo "    Created CloudFront distribution."
else
  echo "    Found existing CloudFront distribution."
fi

DIST_ID=$(node -e "console.log(JSON.parse(process.argv[1]).id)" "$DIST_INFO")
DIST_DOMAIN=$(node -e "console.log(JSON.parse(process.argv[1]).domain)" "$DIST_INFO")
DIST_ARN=$(node -e "console.log(JSON.parse(process.argv[1]).arn)" "$DIST_INFO")

echo "==> Step 6: Attaching private S3 bucket policy for CloudFront OAC..."
POLICY_TMP=$(mktemp)
cat > "$POLICY_TMP" <<JSON
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowCloudFrontServicePrincipalReadOnly",
      "Effect": "Allow",
      "Principal": { "Service": "cloudfront.amazonaws.com" },
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::${BUCKET}/*",
      "Condition": {
        "StringEquals": { "AWS:SourceArn": "${DIST_ARN}" }
      }
    }
  ]
}
JSON
aws s3api put-bucket-policy --bucket "$BUCKET" --policy "file://$POLICY_TMP"
rm -f "$POLICY_TMP"

cat > "$STATE_FILE" <<JSON
{
  "account": "$EXPECTED_ACCOUNT",
  "domain": "$DOMAIN",
  "bucket": "$BUCKET",
  "region": "$REGION",
  "certificateArn": "$CERT_ARN",
  "oacId": "$OAC_ID",
  "responseHeadersPolicyId": "$RH_POLICY_ID",
  "distributionId": "$DIST_ID",
  "distributionDomain": "$DIST_DOMAIN"
}
JSON

echo ""
echo "DONE! Saved deploy state to $STATE_FILE (gitignored)."
echo ""
echo "FINAL STEP IN CLOUDFLARE DNS (nordg.ren):"
echo "  Type:  CNAME"
echo "  Name:  tree"
echo "  Value: $DIST_DOMAIN"
echo "  Proxy: DNS only (gray cloud)"
echo ""
echo "Then deploy your site with: npm run deploy"
