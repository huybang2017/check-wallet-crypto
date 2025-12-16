#!/bin/bash

# Script to package Chrome Extension for submission

echo "📦 Packaging Chrome Extension..."

cd "$(dirname "$0")"

# Remove old zip if exists
rm -f crypto-wallet-checker-extension.zip

# Create zip file
zip -r crypto-wallet-checker-extension.zip . \
  -x "*.git*" \
  -x "*.md" \
  -x "*.DS_Store" \
  -x "node_modules/*" \
  -x "package-extension.sh" \
  -x "DEPLOY.md"

# Check zip size
ZIP_SIZE=$(du -h crypto-wallet-checker-extension.zip | cut -f1)
echo "✅ Extension packaged: crypto-wallet-checker-extension.zip ($ZIP_SIZE)"

# List contents
echo ""
echo "📋 Contents:"
unzip -l crypto-wallet-checker-extension.zip | head -20

echo ""
echo "⚠️  Before submitting:"
echo "   1. Test extension locally"
echo "   2. Update API_BASE_URL in popup.js to production URL"
echo "   3. Ensure all icons are present (icon16.png, icon48.png, icon128.png)"
echo "   4. Review manifest.json version number"

