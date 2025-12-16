import { ethers } from 'ethers';
import { blockchainService } from './blockchain';
import { SupportedChain } from '../utils/validation';

export interface WalletAnalytics {
  totalInflow: string;
  totalOutflow: string;
  netFlow: string;
  transactionCount: number;
  transactionFrequency: number; // transactions per day
  isWhale: boolean;
  tokenDistribution: Array<{
    address: string;
    symbol?: string;
    balance: string;
    percentage: number;
  }>;
  firstSeen: Date | null;
  lastSeen: Date;
}

export class AnalyticsService {
  async getAnalytics(address: string, chain: SupportedChain): Promise<WalletAnalytics> {
    // Get basic stats
    const txCount = await blockchainService.getTransactionCount(address, chain);
    const nativeBalance = await blockchainService.getNativeBalance(address, chain);
    const tokenBalances = await blockchainService.getTokenBalances(address, chain);

    // Calculate token distribution
    const totalBalance = BigInt(nativeBalance);
    const tokenBalancesBigInt = tokenBalances.map((t) => BigInt(t.balance));
    const totalTokens = tokenBalancesBigInt.reduce((sum, b) => sum + b, BigInt(0));
    const totalValue = totalBalance + totalTokens;

    const tokenDistribution = [
      {
        address: 'native',
        symbol: chain === 'ETH' ? 'ETH' : chain === 'BSC' ? 'BNB' : 'MATIC',
        balance: nativeBalance,
        percentage: totalValue > 0 ? Number((totalBalance * BigInt(100)) / totalValue) : 0,
      },
      ...tokenBalances.map((token) => ({
        address: token.address,
        balance: token.balance,
        percentage:
          totalValue > 0
            ? Number((BigInt(token.balance) * BigInt(100)) / totalValue)
            : 0,
      })),
    ];

    // Whale detection (simplified: > 1000 native tokens)
    const nativeBalanceEther = ethers.formatEther(nativeBalance);
    const isWhale = parseFloat(nativeBalanceEther) > 1000;

    // Transaction frequency (simplified calculation)
    // In production, you'd analyze actual transaction timestamps
    const transactionFrequency = txCount > 0 ? txCount / 30 : 0; // Assume 30 days

    return {
      totalInflow: '0', // Would need transaction analysis
      totalOutflow: '0', // Would need transaction analysis
      netFlow: '0',
      transactionCount: txCount,
      transactionFrequency,
      isWhale,
      tokenDistribution,
      firstSeen: null, // Would need historical data
      lastSeen: new Date(),
    };
  }
}

export const analyticsService = new AnalyticsService();

