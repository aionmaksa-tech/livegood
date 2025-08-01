import React from 'react';
import { Loader2 } from 'lucide-react';

const LoadingSpinner = ({ size = 'medium', text = 'Loading...', className = '' }) => {
  const sizeClasses = {
    small: 'w-4 h-4',
    medium: 'w-8 h-8',
    large: 'w-12 h-12'
  };

  return (
    <div className={`flex flex-col items-center justify-center space-y-2 ${className}`}>
      <Loader2 className={`${sizeClasses[size]} animate-spin text-[var(--accent-text)]`} />
      {text && (
        <span className="body-small text-[var(--text-secondary)]">{text}</span>
      )}
    </div>
  );
};

export const LoadingCard = ({ className = '' }) => {
  return (
    <div className={`product-card animate-pulse ${className}`}>
      <div className="h-4 bg-[var(--border-light)] rounded mb-3"></div>
      <div className="h-3 bg-[var(--border-light)] rounded mb-2"></div>
      <div className="h-3 bg-[var(--border-light)] rounded w-3/4"></div>
    </div>
  );
};

export const LoadingBlogCard = ({ className = '' }) => {
  return (
    <div className={`product-card animate-pulse ${className}`}>
      <div className="h-48 bg-[var(--border-light)] rounded-lg mb-4"></div>
      <div className="flex items-center space-x-4 mb-3">
        <div className="h-3 bg-[var(--border-light)] rounded w-16"></div>
        <div className="h-3 bg-[var(--border-light)] rounded w-20"></div>
      </div>
      <div className="h-5 bg-[var(--border-light)] rounded mb-3"></div>
      <div className="h-3 bg-[var(--border-light)] rounded mb-2"></div>
      <div className="h-3 bg-[var(--border-light)] rounded w-3/4"></div>
    </div>
  );
};

export default LoadingSpinner;