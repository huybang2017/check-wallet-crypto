# 🚀 Chrome Extension Deployment Guide

Hướng dẫn đóng gói và đăng Chrome Extension lên Chrome Web Store.

## 📦 Bước 1: Chuẩn bị Extension

### 1.1. Tạo Icons

Tạo các file icon với kích thước:
- `icons/icon16.png` - 16x16 pixels
- `icons/icon48.png` - 48x48 pixels  
- `icons/icon128.png` - 128x128 pixels

Bạn có thể:
- Tạo bằng design tool (Figma, Canva, etc.)
- Hoặc dùng online tool: https://www.favicon-generator.org/

### 1.2. Kiểm tra Manifest

Đảm bảo `manifest.json` đúng format:
- `manifest_version: 3` (Manifest V3 là bắt buộc)
- Tất cả permissions đã khai báo đúng
- Version number đã cập nhật

### 1.3. Test Extension Locally

```bash
# Load extension trong Chrome để test
1. Mở Chrome → chrome://extensions/
2. Bật "Developer mode"
3. Click "Load unpacked"
4. Chọn thư mục extension/
5. Test các tính năng
```

## 📦 Bước 2: Đóng gói Extension

### 2.1. Tạo ZIP file

```bash
cd extension
zip -r ../crypto-wallet-checker-extension.zip . \
  -x "*.git*" \
  -x "*.md" \
  -x "*.DS_Store" \
  -x "node_modules/*"
```

Hoặc dùng lệnh này (từ root project):
```bash
cd extension
zip -r crypto-wallet-checker-extension.zip . \
  --exclude="*.git*" \
  --exclude="*.md" \
  --exclude="*.DS_Store"
```

### 2.2. Kiểm tra ZIP file

- Giải nén và kiểm tra tất cả files có đầy đủ
- Đảm bảo không có file `.env` hoặc sensitive data
- Kích thước ZIP < 10MB (Chrome Web Store limit)

## 🏪 Bước 3: Đăng lên Chrome Web Store

### 3.1. Tạo Developer Account

1. Truy cập: https://chrome.google.com/webstore/devconsole
2. Đăng ký Developer Account ($5 one-time fee)
3. Xác thực tài khoản

### 3.2. Upload Extension

1. Đăng nhập vào Chrome Web Store Developer Dashboard
2. Click "New Item"
3. Upload file ZIP đã đóng gói
4. Điền thông tin:

**Store Listing:**
- **Name**: Crypto Wallet Checker
- **Short description**: Check wallet balances, detect scams, and analyze on-chain data
- **Detailed description**: 
  ```
  Crypto Wallet Checker is a powerful tool to:
  - Check wallet balances (native + ERC20 tokens)
  - Detect scam wallets with risk scoring
  - Analyze on-chain transaction history
  - Support multiple chains (Ethereum, BSC, Polygon)
  
  Features:
  ✅ Real-time balance checking
  ✅ Scam wallet detection
  ✅ Transaction history
  ✅ On-chain analytics
  ✅ Multi-chain support
  ```

- **Category**: Productivity hoặc Developer Tools
- **Language**: English (và các ngôn ngữ khác nếu có)
- **Screenshots**: 
  - 1280x800 hoặc 640x400 (tối thiểu 1, tối đa 5)
  - Chụp màn hình popup và các tính năng chính
- **Small tile icon**: 128x128
- **Promotional images**: (optional)

**Privacy:**
- **Single purpose**: Yes
- **Host permissions**: 
  - `http://localhost:3001/*` (development)
  - Hoặc production API URL
- **Data collection**: Khai báo nếu có collect data

**Distribution:**
- **Visibility**: Public (hoặc Unlisted để test)
- **Regions**: All regions
- **Pricing**: Free

### 3.3. Submit for Review

1. Review lại tất cả thông tin
2. Click "Submit for Review"
3. Thời gian review: 1-3 ngày (thường 1 ngày)
4. Chrome sẽ kiểm tra:
   - Code quality
   - Security
   - Permissions usage
   - Privacy policy (nếu cần)

## ⚠️ Lưu ý quan trọng

### Security
- Không hardcode API keys trong code
- Sử dụng environment variables hoặc config
- Validate tất cả inputs
- Không request permissions không cần thiết

### Privacy
- Nếu collect data, cần Privacy Policy
- Khai báo rõ ràng data usage
- Tuân thủ GDPR nếu có users từ EU

### API Configuration
- Extension hiện tại dùng `localhost:3001`
- Cần update để dùng production API URL
- Hoặc tạo config để switch giữa dev/prod

## 🔄 Update Extension

Khi cần update:

1. Tăng version trong `manifest.json`:
   ```json
   "version": "1.0.1"
   ```

2. Đóng gói lại ZIP

3. Vào Chrome Web Store Developer Dashboard

4. Chọn extension → "Package" → Upload new version

5. Điền "What's new" (changelog)

6. Submit for review

## 📝 Checklist trước khi submit

- [ ] Icons đã tạo đầy đủ (16, 48, 128)
- [ ] Manifest.json đúng format V3
- [ ] Không có sensitive data trong code
- [ ] Test extension hoạt động đúng
- [ ] Screenshots đã chuẩn bị
- [ ] Description đã viết đầy đủ
- [ ] Privacy policy (nếu cần)
- [ ] API URL đã update (nếu dùng production)

## 🛠️ Scripts hữu ích

Tạo script để đóng gói tự động:

```bash
#!/bin/bash
# package-extension.sh

cd extension
rm -f ../crypto-wallet-checker-extension.zip
zip -r ../crypto-wallet-checker-extension.zip . \
  -x "*.git*" \
  -x "*.md" \
  -x "*.DS_Store" \
  -x "node_modules/*"

echo "✅ Extension packaged: crypto-wallet-checker-extension.zip"
```

## 📚 Resources

- Chrome Extension Docs: https://developer.chrome.com/docs/extensions/
- Manifest V3 Migration: https://developer.chrome.com/docs/extensions/mv3/intro/
- Chrome Web Store Policies: https://developer.chrome.com/docs/webstore/policies/

