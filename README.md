# 🔍 Crypto Wallet Checker

A fullstack tool to check crypto wallet balances, detect scam wallets, and perform on-chain analytics.

## 🏗️ Project Structure

```
check-walllet-crypto/
├── backend/          # Node.js + Express + TypeScript API
├── frontend/         # React + TypeScript + Tailwind UI
├── extension/        # Chrome Extension (Manifest v3)
└── prompt.md         # Original prompt
```

## 🚀 Quick Start

### Option 1: Using Docker (Recommended)

```bash
# Start PostgreSQL with Docker
docker-compose up -d postgres

# Update backend/.env with Docker database URL:
# DATABASE_URL="postgresql://wallet_user:wallet_password@localhost:5432/wallet_checker?schema=public"

# Run migrations
cd backend
npx prisma generate
npx prisma migrate dev

# Start backend
npm run dev
```

### Option 2: Local PostgreSQL

```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your database and API keys

# Setup database
npx prisma generate
npx prisma migrate dev

# Run development server
npm run dev
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

### Chrome Extension

1. Create icon files (16x16, 48x48, 128x128) in `extension/icons/`
2. Load extension in Chrome:
   - Go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select `extension/` directory

## 📋 Features

### ✅ Implemented

- ✅ Wallet balance checking (native + ERC20 tokens)
- ✅ Transaction history API
- ✅ Scam wallet detection with risk scoring
- ✅ On-chain analytics (whale detection, token distribution)
- ✅ React UI with Tailwind CSS
- ✅ Risk badges and warnings
- ✅ Analytics dashboard with charts
- ✅ Rate limiting
- ✅ Address validation and checksum
- ✅ Chrome Extension structure

### 🔧 Configuration

#### Backend Environment Variables

```env
PORT=3001
DATABASE_URL="postgresql://..."
ALCHEMY_API_KEY_ETHEREUM=your_key
ALCHEMY_API_KEY_POLYGON=your_key
INFURA_API_KEY_ETHEREUM=your_key
INFURA_API_KEY_BSC=your_key
```

#### Frontend Environment Variables

```env
VITE_API_URL=http://localhost:3001
```

## 📡 API Endpoints

- `GET /api/wallet/balance?address=0x...&chain=ETH`
- `GET /api/wallet/transactions?address=0x...&chain=ETH`
- `GET /api/wallet/risk-score?address=0x...&chain=ETH`
- `GET /api/wallet/analytics?address=0x...&chain=ETH`

## 🛡️ Security

- Rate limiting (100 requests per 15 minutes)
- Input sanitization
- Address checksum validation
- No private key storage
- CORS protection
- Helmet.js security headers

## 🐳 Docker

See [DOCKER.md](./DOCKER.md) for detailed Docker setup instructions.

Quick commands:
```bash
# Start database
docker-compose up -d postgres

# Start Prisma Studio locally (from backend folder)
cd backend && npx prisma studio

# Stop services
docker-compose down

# Reset database (⚠️ deletes data)
docker-compose down -v
```

## 📝 Notes

- Transaction history uses simplified implementation. In production, use indexers like The Graph or Alchemy's Asset Transfers API.
- Token balances show common tokens. For full token lists, integrate with token registry APIs.
- Analytics inflow/outflow requires transaction analysis (currently placeholder).

## 🚢 Deployment

### Backend
- Deploy to Railway, Render, or VPS
- Set environment variables
- Run migrations: `npx prisma migrate deploy`

### Frontend
- Deploy to Vercel or Netlify
- Set `VITE_API_URL` to production backend URL

### Extension
- Package and submit to Chrome Web Store

## 📄 License

MIT

