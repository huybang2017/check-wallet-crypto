import { WalletBalance } from '../types';

interface BalanceCardProps {
  balance: WalletBalance;
}

function BalanceCard({ balance }: BalanceCardProps) {
  const getChainSymbol = () => {
    switch (balance.chain) {
      case 'ETH':
        return 'ETH';
      case 'BSC':
        return 'BNB';
      case 'POLYGON':
        return 'MATIC';
    }
  };

  return (
    <div className="bg-gray-800 rounded-lg shadow-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Wallet Balance</h2>
      <div className="space-y-4">
        <div className="bg-gray-700 rounded-lg p-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-300">Native Balance ({getChainSymbol()})</span>
            <span className="text-2xl font-bold text-white">
              {parseFloat(balance.nativeBalance.ether).toFixed(6)} {getChainSymbol()}
            </span>
          </div>
          {balance.nativeBalance.usd && (
            <div className="text-right text-gray-400 mt-1">
              ${balance.nativeBalance.usd.toLocaleString()}
            </div>
          )}
        </div>

        {balance.tokenBalances.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">Token Balances</h3>
            <div className="space-y-2">
              {balance.tokenBalances.map((token, idx) => (
                <div
                  key={idx}
                  className="bg-gray-700 rounded-lg p-3 flex justify-between items-center"
                >
                  <span className="text-gray-300 font-mono text-sm">
                    {token.address.slice(0, 6)}...{token.address.slice(-4)}
                  </span>
                  <span className="text-white font-semibold">
                    {token.balance}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default BalanceCard;

