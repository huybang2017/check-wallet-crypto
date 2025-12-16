import { AlertCircle, X } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  details?: string;
  onClose?: () => void;
}

function ErrorMessage({ message, details, onClose }: ErrorMessageProps) {
  return (
    <div className="mt-4 p-4 bg-red-900/30 border-2 border-red-500 rounded-lg">
      <div className="flex items-start">
        <AlertCircle className="w-5 h-5 text-red-400 mt-0.5 mr-3 flex-shrink-0" />
        <div className="flex-1">
          <h3 className="text-red-200 font-semibold mb-1">Error</h3>
          <p className="text-red-100 text-sm">{message}</p>
          {details && (
            <details className="mt-2">
              <summary className="text-red-300 text-xs cursor-pointer hover:text-red-200">
                Show details
              </summary>
              <pre className="mt-2 p-2 bg-red-950/50 rounded text-xs text-red-200 overflow-auto">
                {details}
              </pre>
            </details>
          )}
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-2 text-red-400 hover:text-red-300 transition-colors"
            aria-label="Close error"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
}

export default ErrorMessage;

