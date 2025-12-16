import { WalletAnalytics } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface AnalyticsDashboardProps {
  analytics: WalletAnalytics;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899'];

function AnalyticsDashboard({ analytics }: AnalyticsDashboardProps) {
  const pieData = analytics.tokenDistribution.map((token) => ({
    name: token.symbol || token.address.slice(0, 6),
    value: parseFloat(token.balance),
    percentage: token.percentage,
  }));

  const statsData = [
    { name: 'Transactions', value: analytics.transactionCount },
    { name: 'Tx/Day', value: analytics.transactionFrequency.toFixed(2) },
    { name: 'Whale', value: analytics.isWhale ? 'Yes' : 'No' },
  ];

  return (
    <div className="bg-gray-800 rounded-lg shadow-xl p-6">
      <h2 className="text-2xl font-bold text-white mb-6">Wallet Analytics</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-gray-700 rounded-lg p-4">
          <div className="text-gray-400 text-sm">Total Inflow</div>
          <div className="text-2xl font-bold text-green-400">
            {analytics.totalInflow || '0'}
          </div>
        </div>
        <div className="bg-gray-700 rounded-lg p-4">
          <div className="text-gray-400 text-sm">Total Outflow</div>
          <div className="text-2xl font-bold text-red-400">
            {analytics.totalOutflow || '0'}
          </div>
        </div>
        <div className="bg-gray-700 rounded-lg p-4">
          <div className="text-gray-400 text-sm">Net Flow</div>
          <div className="text-2xl font-bold text-white">
            {analytics.netFlow || '0'}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-white mb-4">Token Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percentage }) => `${name}: ${percentage.toFixed(1)}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {pieData.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-gray-700 rounded-lg p-4">
          <h3 className="text-lg font-semibold text-white mb-4">Statistics</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={statsData}>
              <XAxis dataKey="name" stroke="#9ca3af" />
              <YAxis stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ backgroundColor: '#1f2937', border: '1px solid #374151' }}
                labelStyle={{ color: '#fff' }}
              />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-gray-700 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-white mb-4">Additional Info</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-400">Transaction Count:</span>
            <span className="text-white ml-2 font-semibold">{analytics.transactionCount}</span>
          </div>
          <div>
            <span className="text-gray-400">Frequency (tx/day):</span>
            <span className="text-white ml-2 font-semibold">
              {analytics.transactionFrequency.toFixed(2)}
            </span>
          </div>
          <div>
            <span className="text-gray-400">Whale Status:</span>
            <span className={`ml-2 font-semibold ${analytics.isWhale ? 'text-yellow-400' : 'text-gray-300'}`}>
              {analytics.isWhale ? 'Yes 🐋' : 'No'}
            </span>
          </div>
          <div>
            <span className="text-gray-400">Last Seen:</span>
            <span className="text-white ml-2 font-semibold">
              {new Date(analytics.lastSeen).toLocaleString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsDashboard;

