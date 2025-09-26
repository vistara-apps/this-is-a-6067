import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { GenerationForm } from './components/GenerationForm';
import { GenerationResult } from './components/GenerationResult';
import { SavedItems } from './components/SavedItems';
import { Tabs } from './components/Tabs';
import { generateName, generateLore } from './utils/nameGenerators';
import { useLocalStorage } from './hooks/useLocalStorage';

const TABS = [
  { id: 'generate', label: 'Generate' },
  { id: 'saved', label: 'Saved Items' }
];

function App() {
  const [activeTab, setActiveTab] = useState('generate');
  const [currentGeneration, setCurrentGeneration] = useState(null);
  const [loading, setLoading] = useState(false);
  const [savedItems, setSavedItems] = useLocalStorage('loreforge-saved', []);
  const [copyMessage, setCopyMessage] = useState('');

  const handleGenerate = useCallback(async ({ category, style, keywords }) => {
    setLoading(true);
    
    // Simulate API delay for better UX
    await new Promise(resolve => setTimeout(resolve, 800));
    
    const name = generateName(category, style, keywords);
    const lore = generateLore(name, category, style);
    
    const generation = {
      id: Date.now(),
      name,
      lore,
      category,
      style,
      keywords,
      createdAt: new Date().toISOString()
    };
    
    setCurrentGeneration(generation);
    setLoading(false);
  }, []);

  const handleSave = useCallback(() => {
    if (!currentGeneration) return;
    
    const isAlreadySaved = savedItems.some(item => 
      item.name === currentGeneration.name && item.lore === currentGeneration.lore
    );
    
    if (!isAlreadySaved) {
      setSavedItems(prev => [currentGeneration, ...prev]);
    }
  }, [currentGeneration, savedItems, setSavedItems]);

  const handleDeleteSaved = useCallback((id) => {
    setSavedItems(prev => prev.filter(item => item.id !== id));
  }, [setSavedItems]);

  const handleCopy = useCallback((item = currentGeneration) => {
    if (!item) return;
    
    const text = `Name: ${item.name}\n\nLore: ${item.lore}`;
    navigator.clipboard.writeText(text);
    setCopyMessage('Copied to clipboard!');
    setTimeout(() => setCopyMessage(''), 2000);
  }, [currentGeneration]);

  const isCurrentGenerationSaved = currentGeneration && savedItems.some(item => 
    item.name === currentGeneration.name && item.lore === currentGeneration.lore
  );

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-text-primary mb-4">
              Generate Names & Lore
            </h2>
            <p className="text-lg text-text-secondary max-w-2xl mx-auto">
              Create unique, believable names and rich lore for planets, characters, weapons, and locations. 
              Perfect for world-building, game development, and creative writing.
            </p>
          </div>

          <Tabs 
            tabs={TABS}
            activeTab={activeTab}
            onTabChange={setActiveTab}
          />

          {copyMessage && (
            <div className="fixed top-4 right-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded-lg animate-fade-in z-50">
              {copyMessage}
            </div>
          )}

          {activeTab === 'generate' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <GenerationForm onGenerate={handleGenerate} loading={loading} />
              </div>
              
              <div>
                {(currentGeneration || loading) && (
                  <GenerationResult
                    name={currentGeneration?.name}
                    lore={currentGeneration?.lore}
                    onRegenerate={() => handleGenerate(currentGeneration)}
                    onSave={handleSave}
                    onCopy={() => handleCopy()}
                    isSaved={isCurrentGenerationSaved}
                    loading={loading}
                  />
                )}
              </div>
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="max-w-2xl mx-auto">
              <div className="mb-6">
                <h3 className="text-2xl font-semibold text-text-primary mb-2">
                  Your Saved Items
                </h3>
                <p className="text-text-secondary">
                  {savedItems.length} saved items
                </p>
              </div>
              
              <SavedItems
                items={savedItems}
                onDelete={handleDeleteSaved}
                onCopy={handleCopy}
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;