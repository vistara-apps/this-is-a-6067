import React from 'react';
import { Heart, Copy, RefreshCw } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';

export function GenerationResult({ 
  name, 
  lore, 
  onRegenerate, 
  onSave, 
  onCopy,
  isSaved = false,
  loading = false 
}) {
  if (!name && !loading) return null;

  const handleCopy = () => {
    const text = `Name: ${name}\n\nLore: ${lore}`;
    navigator.clipboard.writeText(text);
    onCopy();
  };

  return (
    <Card className="animate-slide-up">
      {loading ? (
        <div className="flex items-center justify-center py-8">
          <RefreshCw className="w-6 h-6 animate-spin text-accent" />
          <span className="ml-2 text-text-secondary">Generating...</span>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-6">
            <div>
              <h3 className="text-2xl font-semibold text-text-primary mb-2">
                {name}
              </h3>
            </div>
            
            <div className="prose prose-sm max-w-none">
              <p className="text-text-secondary leading-relaxed">{lore}</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            <Button 
              onClick={onRegenerate}
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-none"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Generate New
            </Button>
            
            <Button 
              onClick={onSave}
              variant={isSaved ? "secondary" : "outline"}
              size="sm"
              className="flex-1 sm:flex-none"
            >
              <Heart className={`w-4 h-4 mr-2 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </Button>
            
            <Button 
              onClick={handleCopy}
              variant="outline"
              size="sm"
              className="flex-1 sm:flex-none"
            >
              <Copy className="w-4 h-4 mr-2" />
              Copy
            </Button>
          </div>
        </>
      )}
    </Card>
  );
}