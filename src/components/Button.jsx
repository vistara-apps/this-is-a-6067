import React from 'react';
import { clsx } from 'clsx';

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  disabled = false,
  className = '',
  ...props 
}) {
  const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-accent text-white hover:opacity-90',
    secondary: 'bg-surface text-text-primary border border-gray-200 hover:bg-gray-50',
    outline: 'border border-accent text-accent hover:bg-accent hover:text-white'
  };
  
  const sizes = {
    sm: 'px-4 py-2 text-sm rounded-sm',
    md: 'px-6 py-3 rounded-md',
    lg: 'px-8 py-4 text-lg rounded-lg'
  };

  return (
    <button
      className={clsx(
        baseClasses,
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  );
}