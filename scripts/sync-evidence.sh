#!/usr/bin/env bash
# Syncs canonical evidence/ media files with AWS S3 so large scans/PDFs live in S3
# rather than bloating Git history, while remaining directly served at
# https://tree.nordg.ren/evidence/... via CloudFront.
#
# Usage:
#   npm run evidence:push   # Upload local evidence/ -> s3://<bucket>/evidence/
#   npm run evidence:pull   # Download s3://<bucket>/evidence/ -> local evidence/

set -euo pipefail

EXPECTED_ACCOUNT="354450307824"
export AWS_PROFILE="${AWS_PROFILE:-thenorthfork-derek}"
STATE_FILE=".aws-deploy.json"
CMD="${1:-}"

if [[ "$CMD" != "push" && "$CMD" != "pull" ]]; then
  echo "Usage: bash scripts/sync-evidence.sh <push|pull>" >&2
  exit 1
fi

if [[ -f "$STATE_FILE" ]]; then
  BUCKET="${BUCKET_NAME:-$(node -e "console.log(JSON.parse(require('fs').readFileSync('$STATE_FILE','utf8')).bucket)")}"
else
  BUCKET="${BUCKET_NAME:-tree-nordg-ren}"
fi

ACCOUNT=$(aws sts get-caller-identity --query Account --output text)
if [[ "$ACCOUNT" != "$EXPECTED_ACCOUNT" ]]; then
  echo "ERROR: Expected AWS account $EXPECTED_ACCOUNT, got $ACCOUNT." >&2
  exit 1
fi

if [[ "$CMD" == "push" ]]; then
  npm run validate
  echo "==> Pushing evidence/ -> s3://$BUCKET/evidence/..."
  aws s3 sync evidence "s3://$BUCKET/evidence" \
    --exclude ".gitkeep" --exclude ".DS_Store" \
    --cache-control "public, max-age=604800"
else
  echo "==> Pulling s3://$BUCKET/evidence/ -> evidence/..."
  aws s3 sync "s3://$BUCKET/evidence" evidence \
    --exclude ".gitkeep" --exclude ".DS_Store"
fi

echo "Done."
