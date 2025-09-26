import React from 'react';
import { Trash2, Copy } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

export function SavedItems({ items, onDelete, onCopy }) {
  if (!items.length) {
    return (
      <Card>
        <div className="text-center py-8">
          <p className="text-text-secondary">No saved items yet. Generate some names and lore to get started!</p>
        </div>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {items.map((item) => (
        <Card key={item.id} className="transition-all duration-150 hover:shadow-lg">
          <div className="space-y-3">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h4 className="font-semibold text-text-primary">{item.name}</h4>
                <span className="text-sm text-accent capitalize">{item.category}</span>
              </div>
              <div className="flex gap-2">
                <Button
                  onClick={() => onCopy(item)}
                  variant="outline"
                  size="sm"
                >
                  <Copy className="w-4 h-4" />
                </Button>
                <Button
                  onClick={() => onDelete(item.id)}
                  variant="outline"
                  size="sm"
                  className="text-red-500 border-red-200 hover:bg-red-50"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
            
            <p className="text-sm text-text-secondary leading-relaxed">
              {item.lore}
            </p>
            
            <div className="text-xs text-text-secondary">
              Created: {new Date(item.createdAt).toLocaleDateString()}
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}