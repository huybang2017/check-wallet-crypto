import { SupportedChain } from '../types';

interface WalletInputProps {
  address: string;
  chain: SupportedChain;
  onAddressChange: (address: string) => void;
  onChainChange: (chain: SupportedChain) => void;
  onCheck: () => void;
  loading: boolean;
}

function WalletInput({
  address,
  chain,
  onAddressChange,
  onChainChange,
  onCheck,
  loading,
}: WalletInputProps) {
  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Wallet Address
        </label>
        <input
          type="text"
          value={address}
          onChange={(e) => onAddressChange(e.target.value)}
          placeholder="0x..."
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Network
        </label>
        <select
          value={chain}
          onChange={(e) => onChainChange(e.target.value as SupportedChain)}
          className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
        >
          <option value="ETH">Ethereum</option>
          <option value="BSC">Binance Smart Chain</option>
          <option value="POLYGON">Polygon</option>
        </select>
      </div>

      <button
        onClick={onCheck}
        disabled={loading || !address.trim()}
        className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors"
      >
        {loading ? 'Checking...' : 'Check Wallet'}
      </button>
    </div>
  );
}

export default WalletInput;

