import { ethers } from 'ethers';
import { z } from 'zod';

export const supportedChains = ['ETH', 'BSC', 'POLYGON'] as const;
export type SupportedChain = typeof supportedChains[number];

export const walletQuerySchema = z.object({
  address: z.string().min(1, 'Address is required'),
  chain: z.enum(supportedChains, {
    errorMap: () => ({ message: 'Chain must be ETH, BSC, or POLYGON' }),
  }),
});

export function validateAddress(address: string, chain: SupportedChain): boolean {
  try {
    // All EVM chains use the same address format
    return ethers.isAddress(address);
  } catch {
    return false;
  }
}

export function normalizeAddress(address: string): string {
  try {
    return ethers.getAddress(address); // Converts to checksummed address
  } catch {
    throw new Error('Invalid address format');
  }
}

