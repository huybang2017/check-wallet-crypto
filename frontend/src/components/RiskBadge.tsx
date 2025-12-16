import { RiskScore } from '../types';
import { AlertTriangle, Shield, ShieldAlert } from 'lucide-react';

interface RiskBadgeProps {
  riskScore: RiskScore;
}

function RiskBadge({ riskScore }: RiskBadgeProps) {
  const getRiskConfig = () => {
    switch (riskScore.level) {
      case 'SAFE':
        return {
          bg: 'bg-green-900/50',
          border: 'border-green-500',
          text: 'text-green-200',
          icon: Shield,
          label: 'Safe Wallet',
        };
      case 'SUSPICIOUS':
        return {
          bg: 'bg-yellow-900/50',
          border: 'border-yellow-500',
          text: 'text-yellow-200',
          icon: AlertTriangle,
          label: 'Suspicious Wallet',
        };
      case 'SCAM':
        return {
          bg: 'bg-red-900/50',
          border: 'border-red-500',
          text: 'text-red-200',
          icon: ShieldAlert,
          label: 'Scam Wallet',
        };
    }
  };

  const config = getRiskConfig();
  const Icon = config.icon;

  return (
    <div className={`${config.bg} ${config.border} border-2 rounded-lg p-4`}>
      <div className="flex items-center space-x-3">
        <Icon className={`w-6 h-6 ${config.text}`} />
        <div className="flex-1">
          <h3 className={`font-semibold ${config.text} text-lg`}>
            {config.label}
          </h3>
          <p className="text-gray-300 text-sm mt-1">
            Risk Score: {riskScore.score}/100
          </p>
          {riskScore.reasons.length > 0 && (
            <div className="mt-2">
              <p className="text-gray-400 text-sm font-medium mb-1">Reasons:</p>
              <ul className="list-disc list-inside text-gray-300 text-sm space-y-1">
                {riskScore.reasons.map((reason, idx) => (
                  <li key={idx}>{reason}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RiskBadge;

