import React from 'react';
import { clsx } from 'clsx';

export function Input({ 
  label, 
  placeholder = '', 
  className = '',
  error = '',
  ...props 
}) {
  return (
    <div className={clsx('space-y-2', className)}>
      {label && (
        <label className="block text-sm font-medium text-text-primary">
          {label}
        </label>
      )}
      <input
        className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        placeholder={placeholder}
        {...props}
      />
      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}