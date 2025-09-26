import React, { useState } from 'react';
import { Wand2 } from 'lucide-react';
import { Card } from './Card';
import { Button } from './Button';
import { Select } from './Select';
import { Input } from './Input';

const CATEGORIES = [
  { value: 'planet', label: 'Planet' },
  { value: 'character', label: 'Character' },
  { value: 'weapon', label: 'Weapon' },
  { value: 'location', label: 'Location' }
];

const STYLES = [
  { value: 'fantasy', label: 'Fantasy' },
  { value: 'sci-fi', label: 'Sci-Fi' },
  { value: 'grimdark', label: 'Grimdark' },
  { value: 'whimsical', label: 'Whimsical' }
];

export function GenerationForm({ onGenerate, loading = false }) {
  const [category, setCategory] = useState('planet');
  const [style, setStyle] = useState('fantasy');
  const [keywords, setKeywords] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onGenerate({ category, style, keywords });
  };

  return (
    <Card>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="space-y-4">
          <Select
            value={category}
            onChange={setCategory}
            options={CATEGORIES}
            placeholder="Choose category"
          />
          
          <Select
            value={style}
            onChange={setStyle}
            options={STYLES}
            placeholder="Choose style"
          />
          
          <Input
            value={keywords}
            onChange={(e) => setKeywords(e.target.value)}
            placeholder="Keywords (optional)"
            label="Keywords or seed words"
          />
        </div>

        <Button 
          type="submit"
          disabled={loading || !category}
          className="w-full"
        >
          <Wand2 className="w-5 h-5 mr-2" />
          {loading ? 'Generating...' : 'Generate'}
        </Button>
      </form>
    </Card>
  );
}