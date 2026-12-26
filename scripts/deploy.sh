#!/usr/bin/env bash
# Validates genealogy data, builds public (living-redacted) static site,
# syncs to S3, and invalidates CloudFront for https://tree.nordg.ren.

set -euo pipefail

EXPECTED_ACCOUNT="354450307824"
export AWS_PROFILE="${AWS_PROFILE:-thenorthfork-derek}"
STATE_FILE=".aws-deploy.json"

if [[ -f "$STATE_FILE" ]]; then
  BUCKET="${BUCKET_NAME:-$(node -e "console.log(JSON.parse(require('fs').readFileSync('$STATE_FILE','utf8')).bucket)")}"
  DIST_ID="${DISTRIBUTION_ID:-$(node -e "console.log(JSON.parse(require('fs').readFileSync('$STATE_FILE','utf8')).distributionId)")}"
else
  BUCKET="${BUCKET_NAME:-}"
  DIST_ID="${DISTRIBUTION_ID:-}"
fi

if [[ -z "$BUCKET" || -z "$DIST_ID" ]]; then
  echo "ERROR: Missing $STATE_FILE (or BUCKET_NAME / DISTRIBUTION_ID). Run 'npm run provision' first." >&2
  exit 1
fi

echo "==> Verifying AWS account ($EXPECTED_ACCOUNT)..."
ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
if [[ "$ACCOUNT" != "$EXPECTED_ACCOUNT" ]]; then
  echo "ERROR: Expected AWS account $EXPECTED_ACCOUNT, got $ACCOUNT." >&2
  exit 1
fi

echo "==> Building static site into dist/..."
npm run build

# Guarantee anti-indexing robots.txt in dist/
cat > dist/robots.txt <<'TXT'
User-agent: *
Disallow: /
TXT

echo "==> Syncing site files to s3://$BUCKET (preserving S3-hosted evidence/ and research/)..."
aws s3 sync dist "s3://$BUCKET" --delete \
  --exclude "evidence/*" --exclude "research/*" \
  --cache-control "public, max-age=60, must-revalidate"

if [[ -d "dist/evidence" ]]; then
  echo "==> Syncing local evidence/ to s3://$BUCKET/evidence/..."
  aws s3 sync dist/evidence "s3://$BUCKET/evidence" \
    --cache-control "public, max-age=604800"
fi

echo "==> Invalidating CloudFront ($DIST_ID)..."
aws cloudfront create-invalidation \
  --distribution-id "$DIST_ID" \
  --paths "/index.html" "/app.js" "/styles.css" "/robots.txt" "/data/*" >/dev/null

echo "Deployed! Live at https://tree.nordg.ren"
