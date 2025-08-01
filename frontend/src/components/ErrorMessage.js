import React from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

const ErrorMessage = ({ 
  error = 'Something went wrong', 
  onRetry = null, 
  className = '',
  showIcon = true 
}) => {
  return (
    <div className={`product-card text-center ${className}`}>
      {showIcon && (
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto mb-4" />
      )}
      <h3 className="heading-3 text-red-600 mb-2">Oops!</h3>
      <p className="body-medium text-[var(--text-secondary)] mb-4">
        {error}
      </p>
      {onRetry && (
        <button 
          onClick={onRetry}
          className="btn-secondary flex items-center space-x-2 mx-auto"
        >
          <RefreshCw className="w-4 h-4" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
};

export const ErrorBanner = ({ error, onRetry, className = '' }) => {
  return (
    <div className={`bg-red-50 border border-red-200 rounded-lg p-4 ${className}`}>
      <div className="flex items-center space-x-3">
        <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
        <div className="flex-1">
          <p className="body-medium text-red-800">{error}</p>
        </div>
        {onRetry && (
          <button 
            onClick={onRetry}
            className="text-red-600 hover:text-red-800 transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};

export default ErrorMessage;