export type SupportedChain = 'ETH' | 'BSC' | 'POLYGON';

export interface WalletBalance {
  address: string;
  chain: SupportedChain;
  nativeBalance: {
    wei: string;
    ether: string;
    usd: number | null;
  };
  tokenBalances: Array<{
    address: string;
    balance: string;
  }>;
}

export interface RiskScore {
  level: 'SAFE' | 'SUSPICIOUS' | 'SCAM';
  score: number;
  reasons: string[];
}

export interface WalletAnalytics {
  totalInflow: string;
  totalOutflow: string;
  netFlow: string;
  transactionCount: number;
  transactionFrequency: number;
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

