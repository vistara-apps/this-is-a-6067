import React from 'react';
import { Sparkles } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-surface border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-10 h-10 bg-accent rounded-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-text-primary">LoreForge</h1>
              <p className="text-sm text-text-secondary">Craft unique names and lore</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <span className="text-sm text-text-secondary">Free Plan</span>
            <button className="btn-outline text-sm">
              Upgrade to Pro
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}