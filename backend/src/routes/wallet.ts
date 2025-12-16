import { Router, Request, Response } from 'express';
import { ethers } from 'ethers';
import { walletQuerySchema, normalizeAddress, SupportedChain } from '../utils/validation';
import { blockchainService } from '../services/blockchain';
import { scamDetectionService } from '../services/scamDetection';
import { analyticsService } from '../services/analytics';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// GET /api/wallet/balance
router.get('/balance', async (req: Request, res: Response) => {
  try {
    const validation = walletQuerySchema.safeParse(req.query);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        error: validation.error.errors,
      });
    }

    const { address, chain } = validation.data;
    const normalizedAddress = normalizeAddress(address);

    // Fetch balances
    const [nativeBalance, tokenBalances] = await Promise.all([
      blockchainService.getNativeBalance(normalizedAddress, chain),
      blockchainService.getTokenBalances(normalizedAddress, chain),
    ]);

    // Convert to readable format
    const nativeBalanceEther = ethers.formatEther(nativeBalance);

    res.json({
      success: true,
      data: {
        address: normalizedAddress,
        chain,
        nativeBalance: {
          wei: nativeBalance,
          ether: nativeBalanceEther,
          usd: null, // Would need price API
        },
        tokenBalances: tokenBalances.map((token) => ({
          address: token.address,
          balance: token.balance,
          // In production, fetch token metadata (symbol, decimals, etc.)
        })),
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: { message: error.message || 'Failed to fetch balance' },
    });
  }
});

// GET /api/wallet/transactions
router.get('/transactions', async (req: Request, res: Response) => {
  try {
    const validation = walletQuerySchema.safeParse(req.query);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        error: validation.error.errors,
      });
    }

    const { address, chain } = validation.data;
    const normalizedAddress = normalizeAddress(address);
    const limit = parseInt(req.query.limit as string) || 50;

    const transactions = await blockchainService.getTransactionHistory(
      normalizedAddress,
      chain,
      limit
    );

    const txCount = await blockchainService.getTransactionCount(normalizedAddress, chain);

    res.json({
      success: true,
      data: {
        address: normalizedAddress,
        chain,
        transactionCount: txCount,
        transactions: transactions.map(tx => ({ ...tx, chain })), // Add chain info for frontend
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: { message: error.message || 'Failed to fetch transactions' },
    });
  }
});

// GET /api/wallet/risk-score
router.get('/risk-score', async (req: Request, res: Response) => {
  try {
    const validation = walletQuerySchema.safeParse(req.query);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        error: validation.error.errors,
      });
    }

    const { address, chain } = validation.data;
    const normalizedAddress = normalizeAddress(address);

    const riskScore = await scamDetectionService.getRiskScore(normalizedAddress, chain);

    // Log the check
    await prisma.walletCheck.create({
      data: {
        address: normalizedAddress,
        chain,
        riskScore: riskScore.level,
      },
    });

    res.json({
      success: true,
      data: {
        address: normalizedAddress,
        chain,
        riskScore,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: { message: error.message || 'Failed to check risk score' },
    });
  }
});

// GET /api/wallet/analytics
router.get('/analytics', async (req: Request, res: Response) => {
  try {
    const validation = walletQuerySchema.safeParse(req.query);
    if (!validation.success) {
      return res.status(400).json({
        success: false,
        error: validation.error.errors,
      });
    }

    const { address, chain } = validation.data;
    const normalizedAddress = normalizeAddress(address);

    const analytics = await analyticsService.getAnalytics(normalizedAddress, chain);

    res.json({
      success: true,
      data: {
        address: normalizedAddress,
        chain,
        analytics,
      },
    });
  } catch (error: any) {
    res.status(500).json({
      success: false,
      error: { message: error.message || 'Failed to fetch analytics' },
    });
  }
});

export { router as walletRouter };

