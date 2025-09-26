import React from 'react';
import { ChevronDown } from 'lucide-react';
import { clsx } from 'clsx';

export function Select({ 
  options = [], 
  value, 
  onChange, 
  placeholder = 'Select option',
  className = '',
  ...props 
}) {
  return (
    <div className={clsx('relative', className)}>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 bg-surface border border-gray-200 rounded-md appearance-none pr-10 focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
        {...props}
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      <ChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary pointer-events-none" />
    </div>
  );
}