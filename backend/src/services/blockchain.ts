import { ethers } from 'ethers';
import { SupportedChain } from '../utils/validation';

interface ChainConfig {
  rpcUrl: string;
  chainId: number;
  name: string;
}

// Helper to check if API key is valid (not placeholder)
function isValidApiKey(key: string | undefined): boolean {
  return !!key && 
         key !== 'your_alchemy_key_here' && 
         key !== 'your_infura_key_here' &&
         key.trim().length > 0;
}

const chainConfigs: Record<SupportedChain, ChainConfig> = {
  ETH: {
    rpcUrl: isValidApiKey(process.env.ALCHEMY_API_KEY_ETHEREUM)
      ? `https://eth-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY_ETHEREUM}`
      : isValidApiKey(process.env.INFURA_API_KEY_ETHEREUM)
      ? `https://mainnet.infura.io/v3/${process.env.INFURA_API_KEY_ETHEREUM}`
      : 'https://eth.llamarpc.com', // Public RPC fallback
    chainId: 1,
    name: 'Ethereum',
  },
  BSC: {
    rpcUrl: 'https://bsc-dataseed1.binance.org/', // Public RPC (BSC doesn't need API key)
    chainId: 56,
    name: 'Binance Smart Chain',
  },
  POLYGON: {
    rpcUrl: isValidApiKey(process.env.ALCHEMY_API_KEY_POLYGON)
      ? `https://polygon-mainnet.g.alchemy.com/v2/${process.env.ALCHEMY_API_KEY_POLYGON}`
      : 'https://polygon-rpc.com/', // Public RPC fallback
    chainId: 137,
    name: 'Polygon',
  },
};

export class BlockchainService {
  private providers: Map<SupportedChain, ethers.JsonRpcProvider> = new Map();

  private getProvider(chain: SupportedChain): ethers.JsonRpcProvider {
    if (!this.providers.has(chain)) {
      const config = chainConfigs[chain];
      
      // Validate RPC URL
      if (!config.rpcUrl || config.rpcUrl.includes('undefined')) {
        throw new Error(`Invalid RPC URL for ${chain}. Please configure API keys in .env file or use public RPC.`);
      }
      
      console.log(`[BlockchainService] Using RPC for ${chain}: ${config.rpcUrl.replace(/\/v[23]\/[^/]+/, '/v*/***')}`);
      
      const provider = new ethers.JsonRpcProvider(config.rpcUrl);
      this.providers.set(chain, provider);
    }
    return this.providers.get(chain)!;
  }

  async getNativeBalance(address: string, chain: SupportedChain): Promise<string> {
    const provider = this.getProvider(chain);
    const balance = await provider.getBalance(address);
    return balance.toString();
  }

  async getTokenBalances(address: string, chain: SupportedChain): Promise<any[]> {
    // This is a simplified version. In production, you'd use token lists
    // or indexer services like The Graph
    const provider = this.getProvider(chain);
    
    // Common ERC20 tokens per chain
    const commonTokens: Record<SupportedChain, string[]> = {
      ETH: [
        '0xdAC17F958D2ee523a2206206994597C13D831ec7', // USDT
        '0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48', // USDC
        '0x6B175474E89094C44Da98b954EedeAC495271d0F', // DAI
      ],
      BSC: [
        '0x55d398326f99059fF775485246999027B3197955', // USDT
        '0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d', // USDC
      ],
      POLYGON: [
        '0xc2132D05D31c914a87C6611C10748AEb04B58e8F', // USDT
        '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174', // USDC
      ],
    };

    const tokens = commonTokens[chain] || [];
    const balances = await Promise.all(
      tokens.map(async (tokenAddress) => {
        try {
          const abi = ['function balanceOf(address) view returns (uint256)'];
          const contract = new ethers.Contract(tokenAddress, abi, provider);
          const balance = await contract.balanceOf(address);
          return {
            address: tokenAddress,
            balance: balance.toString(),
          };
        } catch {
          return null;
        }
      })
    );

    return balances.filter((b) => b !== null) as any[];
  }

  async getTransactionHistory(
    address: string,
    chain: SupportedChain,
    limit: number = 50
  ): Promise<any[]> {
    try {
      // Use Blockscout (open-source block explorer) - free and no API key needed
      const blockscoutApis: Record<SupportedChain, string> = {
        ETH: 'https://eth.blockscout.com/api',
        BSC: 'https://bsc.blockscout.com/api',
        POLYGON: 'https://polygon.blockscout.com/api',
      };

      const apiUrl = blockscoutApis[chain];
      
      // Fetch transactions using Blockscout API
      const response = await fetch(
        `${apiUrl}?module=account&action=txlist&address=${address}&startblock=0&endblock=99999999&page=1&offset=${limit}&sort=desc`
      );

      if (!response.ok) {
        // Fallback to Etherscan V2 if Blockscout fails
        return await this.getTransactionHistoryEtherscanV2(address, chain, limit);
      }

      const data = await response.json() as {
        status: string;
        message: string;
        result?: any[];
      };

      // Blockscout returns status "1" and message "OK" for success
      if (data.status === '0' || data.message !== 'OK') {
        if (data.message === 'No transactions found') {
          return [];
        }
        // Try Etherscan V2 as fallback
        return await this.getTransactionHistoryEtherscanV2(address, chain, limit);
      }

      if (!data.result || !Array.isArray(data.result) || data.result.length === 0) {
        return [];
      }

      // Transform to our format
      return data.result.slice(0, limit).map((tx: any) => ({
        hash: tx.hash,
        from: tx.from,
        to: tx.to,
        value: tx.value || '0',
        valueEther: ethers.formatEther(tx.value || '0'),
        timestamp: parseInt(tx.timeStamp) * 1000, // Convert to milliseconds
        blockNumber: tx.blockNumber,
        confirmations: tx.confirmations || '0',
        gasUsed: tx.gasUsed || '0',
        gasPrice: tx.gasPrice || '0',
        isError: tx.isError === '1' || tx.txreceipt_status === '0',
        methodId: tx.methodId,
        functionName: tx.functionName,
      }));
    } catch (error: any) {
      console.error('[BlockchainService] Error fetching transaction history:', error.message);
      // Try Etherscan V2 as fallback
      try {
        return await this.getTransactionHistoryEtherscanV2(address, chain, limit);
      } catch (fallbackError: any) {
        console.error('[BlockchainService] Fallback also failed:', fallbackError.message);
        return [];
      }
    }
  }

  private async getTransactionHistoryEtherscanV2(
    address: string,
    chain: SupportedChain,
    limit: number
  ): Promise<any[]> {
    // Etherscan V2 API requires API key, but we'll try without it first
    const explorerApis: Record<SupportedChain, string> = {
      ETH: 'https://api.etherscan.io/api',
      BSC: 'https://api.bscscan.com/api',
      POLYGON: 'https://api.polygonscan.com/api',
    };

    const apiUrl = explorerApis[chain];
    const apiKey = process.env.ETHERSCAN_API_KEY || process.env.BSCSCAN_API_KEY || process.env.POLYGONSCAN_API_KEY || '';
    const apiKeyParam = apiKey && apiKey !== 'YourApiKeyToken' ? `&apikey=${apiKey}` : '';

    try {
      const response = await fetch(
        `${apiUrl}?module=account&action=txlist&address=${address}&startblock=0&endblock=99999999&page=1&offset=${limit}&sort=desc${apiKeyParam}`
      );

      if (!response.ok) {
        return [];
      }

      const data = await response.json() as {
        status: string;
        message: string;
        result?: any[];
      };

      if (data.status === '0') {
        // Check if it's a deprecation message
        if (data.message.includes('deprecated') || data.message.includes('V2')) {
          console.warn('[BlockchainService] Etherscan V1 deprecated, need API key for V2');
          return [];
        }
        if (data.message === 'No transactions found') {
          return [];
        }
        return [];
      }

      if (data.status === '1' && Array.isArray(data.result)) {
        return data.result.slice(0, limit).map((tx: any) => ({
          hash: tx.hash,
          from: tx.from,
          to: tx.to,
          value: tx.value || '0',
          valueEther: ethers.formatEther(tx.value || '0'),
          timestamp: parseInt(tx.timeStamp) * 1000,
          blockNumber: tx.blockNumber,
          confirmations: tx.confirmations || '0',
          gasUsed: tx.gasUsed || '0',
          gasPrice: tx.gasPrice || '0',
          isError: tx.isError === '1' || tx.txreceipt_status === '0',
          methodId: tx.methodId,
          functionName: tx.functionName,
        }));
      }

      return [];
    } catch (error: any) {
      console.error('[BlockchainService] Etherscan V2 error:', error.message);
      return [];
    }
  }

  async getTransactionCount(address: string, chain: SupportedChain): Promise<number> {
    const provider = this.getProvider(chain);
    return await provider.getTransactionCount(address);
  }
}

export const blockchainService = new BlockchainService();

