import React from 'react';
import { clsx } from 'clsx';

export function Tabs({ tabs, activeTab, onTabChange, className = '' }) {
  return (
    <div className={clsx('border-b border-gray-200', className)}>
      <nav className="-mb-px flex space-x-8">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={clsx(
              'py-2 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors duration-150',
              activeTab === tab.id
                ? 'border-accent text-accent'
                : 'border-transparent text-text-secondary hover:text-text-primary hover:border-gray-300'
            )}
          >
            {tab.label}
          </button>
        ))}
      </nav>
    </div>
  );
}