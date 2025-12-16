interface TransactionTableProps {
  transactions: any[];
}

function TransactionTable({ transactions }: TransactionTableProps) {
  if (transactions.length === 0) {
    return (
      <div className="bg-gray-800 rounded-lg shadow-xl p-6">
        <h2 className="text-2xl font-bold text-white mb-4">Transaction History</h2>
        <p className="text-gray-400">
          No transactions found for this wallet address.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-gray-800 rounded-lg shadow-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-4">Transaction History</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="border-b border-gray-700">
              <th className="pb-3 text-gray-300 font-semibold">Hash</th>
              <th className="pb-3 text-gray-300 font-semibold">From</th>
              <th className="pb-3 text-gray-300 font-semibold">To</th>
              <th className="pb-3 text-gray-300 font-semibold">Value</th>
              <th className="pb-3 text-gray-300 font-semibold">Status</th>
              <th className="pb-3 text-gray-300 font-semibold">Time</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((tx, idx) => (
              <tr key={idx} className="border-b border-gray-700/50 hover:bg-gray-700/30 transition-colors">
                <td className="py-3 text-gray-300 font-mono text-sm">
                  <a
                    href={`https://${tx.chain === 'ETH' ? 'etherscan.io' : tx.chain === 'BSC' ? 'bscscan.com' : 'polygonscan.com'}/tx/${tx.hash}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 underline"
                  >
                    {tx.hash?.slice(0, 10)}...{tx.hash?.slice(-8)}
                  </a>
                </td>
                <td className="py-3 text-gray-300 font-mono text-sm">
                  {tx.from?.slice(0, 8)}...{tx.from?.slice(-6)}
                </td>
                <td className="py-3 text-gray-300 font-mono text-sm">
                  {tx.to?.slice(0, 8)}...{tx.to?.slice(-6)}
                </td>
                <td className="py-3 text-white">
                  {tx.valueEther ? `${parseFloat(tx.valueEther).toFixed(6)} ETH` : '0 ETH'}
                </td>
                <td className="py-3">
                  {tx.isError ? (
                    <span className="px-2 py-1 bg-red-900/50 text-red-300 rounded text-xs">Failed</span>
                  ) : (
                    <span className="px-2 py-1 bg-green-900/50 text-green-300 rounded text-xs">Success</span>
                  )}
                </td>
                <td className="py-3 text-gray-400 text-sm">
                  {tx.timestamp ? new Date(tx.timestamp).toLocaleString() : 'N/A'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default TransactionTable;

