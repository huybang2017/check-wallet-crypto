import WalletChecker from './components/WalletChecker';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">
            🔍 Crypto Wallet Checker
          </h1>
          <p className="text-gray-400">
            Check wallet balances, detect scams, and analyze on-chain data
          </p>
        </header>
        <WalletChecker />
      </div>
    </div>
  );
}

export default App;

