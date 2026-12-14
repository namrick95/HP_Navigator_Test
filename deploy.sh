#!/usr/bin/env bash
# Deploy the phone demo to a private S3 bucket behind CloudFront.
# First run:  DEMO_USER=hp DEMO_PASSWORD=... ./deploy.sh <bucket-name>
# Re-deploy:  ./deploy.sh <bucket-name> update
# New password: DEMO_USER=hp DEMO_PASSWORD=... ./deploy.sh <bucket-name> password
# Requires: AWS CLI v2, jq, and credentials with S3 + CloudFront rights.
# DEMO_USER/DEMO_PASSWORD enable a browser login prompt; only a SHA-256 of the credentials is sent to AWS.
set -euo pipefail
BUCKET="${1:?usage: ./deploy.sh <bucket-name> [update|password]}"
MODE="${2:-create}"
REGION="${AWS_REGION:-us-east-1}"
DIR="$(cd "$(dirname "$0")" && pwd)"
STATE="$DIR/.deploy-state.json"
FILES=(index.html phone.html config.js library.js)
FUNC_NAME="${BUCKET}-basic-auth"

auth_function() {
  local hash
  hash="$(printf 'Basic %s' "$(printf '%s:%s' "$DEMO_USER" "$DEMO_PASSWORD" | base64)" | shasum -a 256 | cut -d' ' -f1)"
  cat > /tmp/basic-auth.js <<JS
import crypto from 'crypto';
function handler(event) {
  var h = event.request.headers.authorization;
  if (h && crypto.createHash('sha256').update(h.value).digest('hex') === '${hash}') return event.request;
  return { statusCode: 401, statusDescription: 'Unauthorized',
    headers: { 'www-authenticate': { value: 'Basic realm="HP Navigator demo"' } } };
}
JS
  local etag
  if etag="$(aws cloudfront describe-function --name "$FUNC_NAME" --query ETag --output text 2>/dev/null)"; then
    etag="$(aws cloudfront update-function --name "$FUNC_NAME" --if-match "$etag" --function-config Comment="Demo login",Runtime=cloudfront-js-2.0 \
      --function-code fileb:///tmp/basic-auth.js --query ETag --output text)"
  else
    etag="$(aws cloudfront create-function --name "$FUNC_NAME" --function-config Comment="Demo login",Runtime=cloudfront-js-2.0 \
      --function-code fileb:///tmp/basic-auth.js --query ETag --output text)"
  fi
  aws cloudfront publish-function --name "$FUNC_NAME" --if-match "$etag" >/dev/null
  rm -f /tmp/basic-auth.js
  aws cloudfront describe-function --name "$FUNC_NAME" --stage LIVE --query FunctionSummary.FunctionMetadata.FunctionARN --output text
}

upload() {
  for f in "${FILES[@]}"; do
    ct="text/html; charset=utf-8"; [[ "$f" == *.js ]] && ct="application/javascript; charset=utf-8"
    aws s3 cp "$DIR/$f" "s3://$BUCKET/$f" --content-type "$ct" --cache-control "public, max-age=300" --region "$REGION" >/dev/null
    echo "  uploaded $f"
  done
}

if [[ "$MODE" == "update" ]]; then
  DIST_ID="$(jq -r .distributionId "$STATE")"
  upload
  aws cloudfront create-invalidation --distribution-id "$DIST_ID" --paths "/*" >/dev/null
  echo "Updated: https://$(jq -r .domain "$STATE")"
  exit 0
fi

if [[ "$MODE" == "password" ]]; then
  : "${DEMO_USER:?set DEMO_USER}" "${DEMO_PASSWORD:?set DEMO_PASSWORD}"
  auth_function >/dev/null
  echo "Password updated for https://$(jq -r .domain "$STATE")"
  exit 0
fi

: "${DEMO_USER:?set DEMO_USER and DEMO_PASSWORD to protect the site}" "${DEMO_PASSWORD:?set DEMO_PASSWORD}"
echo "0/5 Creating login function"
FUNC_ARN="$(auth_function)"

ACCOUNT="$(aws sts get-caller-identity --query Account --output text)"
echo "1/5 Creating private bucket s3://$BUCKET ($REGION)"
if [[ "$REGION" == "us-east-1" ]]; then
  aws s3api create-bucket --bucket "$BUCKET" --region "$REGION" >/dev/null
else
  aws s3api create-bucket --bucket "$BUCKET" --region "$REGION" --create-bucket-configuration LocationConstraint="$REGION" >/dev/null
fi
aws s3api put-public-access-block --bucket "$BUCKET" --public-access-block-configuration \
  BlockPublicAcls=true,IgnorePublicAcls=true,BlockPublicPolicy=true,RestrictPublicBuckets=true

echo "2/5 Uploading files"; upload

echo "3/5 Creating Origin Access Control"
OAC_ID="$(aws cloudfront create-origin-access-control --origin-access-control-config \
  "Name=${BUCKET}-oac,SigningProtocol=sigv4,SigningBehavior=always,OriginAccessControlOriginType=s3" \
  --query OriginAccessControl.Id --output text)"

echo "4/5 Creating CloudFront distribution"
cat > /tmp/dist-config.json <<JSON
{
  "CallerReference": "phone-demo-$(date +%s)",
  "Comment": "Genesys virtual agent phone demo",
  "Enabled": true,
  "DefaultRootObject": "index.html",
  "PriceClass": "PriceClass_100",
  "HttpVersion": "http2and3",
  "Origins": { "Quantity": 1, "Items": [{
    "Id": "s3-${BUCKET}", "DomainName": "${BUCKET}.s3.${REGION}.amazonaws.com",
    "OriginAccessControlId": "${OAC_ID}", "S3OriginConfig": { "OriginAccessIdentity": "" } }] },
  "DefaultCacheBehavior": {
    "TargetOriginId": "s3-${BUCKET}", "ViewerProtocolPolicy": "redirect-to-https",
    "CachePolicyId": "658327ea-f89d-4fab-a63d-7e88639e58f6", "Compress": true,
    "AllowedMethods": { "Quantity": 2, "Items": ["GET", "HEAD"] },
    "FunctionAssociations": { "Quantity": 1, "Items": [{ "EventType": "viewer-request", "FunctionARN": "${FUNC_ARN}" }] } }
}
JSON
read -r DIST_ID DOMAIN < <(aws cloudfront create-distribution --distribution-config file:///tmp/dist-config.json \
  --query "Distribution.[Id,DomainName]" --output text)

echo "5/5 Granting CloudFront read access to the bucket"
cat > /tmp/bucket-policy.json <<JSON
{ "Version": "2012-10-17", "Statement": [{ "Sid": "AllowCloudFrontRead", "Effect": "Allow",
  "Principal": { "Service": "cloudfront.amazonaws.com" }, "Action": "s3:GetObject",
  "Resource": "arn:aws:s3:::${BUCKET}/*",
  "Condition": { "StringEquals": { "AWS:SourceArn": "arn:aws:cloudfront::${ACCOUNT}:distribution/${DIST_ID}" } } }] }
JSON
aws s3api put-bucket-policy --bucket "$BUCKET" --policy file:///tmp/bucket-policy.json
printf '{"bucket":"%s","distributionId":"%s","domain":"%s","oacId":"%s"}\n' "$BUCKET" "$DIST_ID" "$DOMAIN" "$OAC_ID" > "$STATE"
echo; echo "Done. Live in ~5 minutes: https://$DOMAIN"
echo "Next: add https://$DOMAIN to your Messenger Deployment's allowed domains."
