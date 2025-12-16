import axios, { AxiosError } from 'axios';
import { WalletBalance, RiskScore, WalletAnalytics, SupportedChain } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Error handler helper
export function getErrorMessage(error: unknown): { message: string; details?: string } {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<any>;
    
    // Network error
    if (!axiosError.response) {
      return {
        message: 'Network error: Unable to connect to server',
        details: axiosError.message,
      };
    }

    // Server error response
    const status = axiosError.response.status;
    const data = axiosError.response.data;

    // Extract error message from response
    let message = 'An error occurred';
    let details: string | undefined;

    if (data?.error) {
      if (typeof data.error === 'string') {
        message = data.error;
      } else if (data.error.message) {
        message = data.error.message;
        if (data.error.stack) {
          details = data.error.stack;
        }
      } else if (Array.isArray(data.error)) {
        message = data.error.map((e: any) => e.message || e).join(', ');
      }
    } else if (data?.message) {
      message = data.message;
    }

    // Add status code context
    if (status === 400) {
      message = `Invalid request: ${message}`;
    } else if (status === 401) {
      message = `Authentication error: ${message}`;
    } else if (status === 404) {
      message = `Not found: ${message}`;
    } else if (status === 429) {
      message = `Rate limit exceeded: Please try again later`;
    } else if (status >= 500) {
      message = `Server error: ${message}`;
    }

    // Add request URL for debugging
    if (axiosError.config?.url) {
      details = `Request: ${axiosError.config.method?.toUpperCase()} ${axiosError.config.url}\n${details || ''}`;
    }

    return { message, details };
  }

  // Generic error
  if (error instanceof Error) {
    return {
      message: error.message || 'An unexpected error occurred',
      details: error.stack,
    };
  }

  return {
    message: 'An unknown error occurred',
  };
}

export const walletAPI = {
  async getBalance(address: string, chain: SupportedChain): Promise<WalletBalance> {
    const response = await api.get('/api/wallet/balance', {
      params: { address, chain },
    });
    return response.data.data;
  },

  async getTransactions(address: string, chain: SupportedChain, limit?: number) {
    const response = await api.get('/api/wallet/transactions', {
      params: { address, chain, limit },
    });
    return response.data.data;
  },

  async getRiskScore(address: string, chain: SupportedChain): Promise<RiskScore> {
    const response = await api.get('/api/wallet/risk-score', {
      params: { address, chain },
    });
    return response.data.data.riskScore;
  },

  async getAnalytics(address: string, chain: SupportedChain): Promise<WalletAnalytics> {
    const response = await api.get('/api/wallet/analytics', {
      params: { address, chain },
    });
    return response.data.data.analytics;
  },
};

