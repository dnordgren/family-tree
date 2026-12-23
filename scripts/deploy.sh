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

echo "==> Running data & privacy validation..."
npm run validate

echo "==> Generating public (living-redacted) GEDCOM export..."
npm run gedcom:public

if [[ ! -d "site" ]]; then
  echo "ERROR: site/ has not been scaffolded yet (Phase 2). Nothing to deploy." >&2
  exit 1
fi

echo "==> Building static site into dist/..."
npm --prefix site run build

# Guarantee anti-indexing robots.txt in dist/
cat > dist/robots.txt <<'TXT'
User-agent: *
Disallow: /
TXT

echo "==> Syncing immutable assets & evidence to s3://$BUCKET..."
if [[ -d "dist/assets" ]]; then
  aws s3 sync dist/assets "s3://$BUCKET/assets" --delete \
    --cache-control "public, max-age=31536000, immutable"
fi
if [[ -d "dist/evidence" ]]; then
  aws s3 sync dist/evidence "s3://$BUCKET/evidence" --delete \
    --cache-control "public, max-age=604800"
fi

echo "==> Syncing HTML, data, and root files to s3://$BUCKET..."
aws s3 sync dist "s3://$BUCKET" --delete \
  --exclude "assets/*" --exclude "evidence/*" \
  --cache-control "public, max-age=60, must-revalidate"

echo "==> Invalidating CloudFront ($DIST_ID)..."
aws cloudfront create-invalidation \
  --distribution-id "$DIST_ID" \
  --paths "/index.html" "/robots.txt" "/data/*" >/dev/null

echo "Deployed! Live at https://tree.nordg.ren"
