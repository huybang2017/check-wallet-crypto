-- CreateTable
CREATE TABLE "ScamWallet" (
    "id" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "chain" TEXT NOT NULL,
    "riskLevel" TEXT NOT NULL,
    "reason" TEXT[],
    "source" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "ScamWallet_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "WalletCheck" (
    "id" TEXT NOT NULL,
    "address" TEXT NOT NULL,
    "chain" TEXT NOT NULL,
    "checkedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "riskScore" TEXT,
    "balance" TEXT,
    "txCount" INTEGER,

    CONSTRAINT "WalletCheck_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "ScamWallet_address_key" ON "ScamWallet"("address");

-- CreateIndex
CREATE INDEX "ScamWallet_address_idx" ON "ScamWallet"("address");

-- CreateIndex
CREATE INDEX "ScamWallet_chain_idx" ON "ScamWallet"("chain");

-- CreateIndex
CREATE INDEX "ScamWallet_riskLevel_idx" ON "ScamWallet"("riskLevel");

-- CreateIndex
CREATE INDEX "WalletCheck_address_idx" ON "WalletCheck"("address");

-- CreateIndex
CREATE INDEX "WalletCheck_chain_idx" ON "WalletCheck"("chain");

-- CreateIndex
CREATE INDEX "WalletCheck_checkedAt_idx" ON "WalletCheck"("checkedAt");
