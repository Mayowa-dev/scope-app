import React from 'react';

const ErrorBanner = ({ message }) => {
  if (!message) return null;
  return (
    <div className="bg-red-900/20 border border-red-900/50 rounded-md p-4 mb-4">
      <div className="flex items-center gap-2">
        <span className="text-red-500 font-bold">JSON Error</span>
      </div>
      <p className="text-red-200/80 font-mono text-sm mt-1">{message}</p>
    </div>
  );
};

export default ErrorBanner;
