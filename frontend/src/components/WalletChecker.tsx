import { useState } from 'react';
import { SupportedChain } from '../types';
import WalletInput from './WalletInput';
import BalanceCard from './BalanceCard';
import RiskBadge from './RiskBadge';
import TransactionTable from './TransactionTable';
import AnalyticsDashboard from './AnalyticsDashboard';
import ErrorMessage from './ErrorMessage';
import { walletAPI, getErrorMessage } from '../services/api';
import { validateWalletAddress } from '../utils/validation';
import { WalletBalance, RiskScore, WalletAnalytics } from '../types';

interface ErrorState {
  message: string;
  details?: string;
}

function WalletChecker() {
  const [address, setAddress] = useState('');
  const [chain, setChain] = useState<SupportedChain>('ETH');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<ErrorState | null>(null);
  const [balance, setBalance] = useState<WalletBalance | null>(null);
  const [riskScore, setRiskScore] = useState<RiskScore | null>(null);
  const [analytics, setAnalytics] = useState<WalletAnalytics | null>(null);
  const [transactions, setTransactions] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'balance' | 'analytics'>('balance');

  const handleCheck = async () => {
    // Validate address
    const validation = validateWalletAddress(address);
    if (!validation.valid) {
      setError({
        message: validation.error || 'Invalid wallet address',
      });
      return;
    }

    setLoading(true);
    setError(null);
    setBalance(null);
    setRiskScore(null);
    setAnalytics(null);
    setTransactions([]);

    try {
      // Try to fetch all data, but handle individual errors
      const results = await Promise.allSettled([
        walletAPI.getBalance(address, chain),
        walletAPI.getRiskScore(address, chain),
        walletAPI.getAnalytics(address, chain),
        walletAPI.getTransactions(address, chain),
      ]);

      // Process results
      if (results[0].status === 'fulfilled') {
        setBalance(results[0].value);
      } else {
        const errorInfo = getErrorMessage(results[0].reason);
        setError({
          message: `Failed to fetch balance: ${errorInfo.message}`,
          details: errorInfo.details,
        });
        return;
      }

      if (results[1].status === 'fulfilled') {
        setRiskScore(results[1].value);
      }

      if (results[2].status === 'fulfilled') {
        setAnalytics(results[2].value);
      }

      if (results[3].status === 'fulfilled') {
        setTransactions(results[3].value.transactions || []);
      }
    } catch (err) {
      const errorInfo = getErrorMessage(err);
      setError(errorInfo);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="bg-gray-800 rounded-lg shadow-xl p-6 mb-6">
        <WalletInput
          address={address}
          chain={chain}
          onAddressChange={setAddress}
          onChainChange={setChain}
          onCheck={handleCheck}
          loading={loading}
        />
        {error && (
          <ErrorMessage
            message={error.message}
            details={error.details}
            onClose={() => setError(null)}
          />
        )}
      </div>

      {riskScore && (
        <div className="mb-6">
          <RiskBadge riskScore={riskScore} />
        </div>
      )}

      {balance && (
        <>
          <div className="mb-6">
            <div className="flex space-x-2 mb-4">
              <button
                onClick={() => setActiveTab('balance')}
                className={`px-4 py-2 rounded-lg font-medium ${
                  activeTab === 'balance'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Balance & Transactions
              </button>
              <button
                onClick={() => setActiveTab('analytics')}
                className={`px-4 py-2 rounded-lg font-medium ${
                  activeTab === 'analytics'
                    ? 'bg-blue-600 text-white'
                    : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                }`}
              >
                Analytics
              </button>
            </div>
          </div>

          {activeTab === 'balance' && (
            <div className="space-y-6">
              <BalanceCard balance={balance} />
              <TransactionTable transactions={transactions} />
            </div>
          )}

          {activeTab === 'analytics' && analytics && (
            <AnalyticsDashboard analytics={analytics} />
          )}
        </>
      )}
    </div>
  );
}

export default WalletChecker;

