import { PrismaClient } from '@prisma/client';
import { SupportedChain } from '../utils/validation';

const prisma = new PrismaClient();

export type RiskLevel = 'SAFE' | 'SUSPICIOUS' | 'SCAM';

export interface RiskScore {
  level: RiskLevel;
  score: number;
  reasons: string[];
}

export class ScamDetectionService {
  async checkWallet(address: string, chain: SupportedChain): Promise<RiskScore> {
    // Check internal database
    const scamWallet = await prisma.scamWallet.findUnique({
      where: { address: address.toLowerCase() },
    });

    if (scamWallet) {
      return {
        level: scamWallet.riskLevel as RiskLevel,
        score: scamWallet.riskLevel === 'SCAM' ? 100 : 50,
        reasons: scamWallet.reason,
      };
    }

    // Additional checks can be added here:
    // - Check against external blacklists
    // - Analyze transaction patterns
    // - Check for known scam patterns

    // For now, return SAFE if not in database
    return {
      level: 'SAFE',
      score: 0,
      reasons: [],
    };
  }

  async addScamWallet(
    address: string,
    chain: SupportedChain,
    riskLevel: RiskLevel,
    reasons: string[],
    source: string = 'INTERNAL'
  ): Promise<void> {
    await prisma.scamWallet.upsert({
      where: { address: address.toLowerCase() },
      update: {
        chain,
        riskLevel,
        reason: reasons,
        source,
        updatedAt: new Date(),
      },
      create: {
        address: address.toLowerCase(),
        chain,
        riskLevel,
        reason: reasons,
        source,
      },
    });
  }

  async getRiskScore(address: string, chain: SupportedChain): Promise<RiskScore> {
    return this.checkWallet(address, chain);
  }
}

export const scamDetectionService = new ScamDetectionService();

