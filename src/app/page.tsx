'use client';

import { useState } from 'react';
import { useRecipes } from '@/hooks/useRecipes';
import RecipeCard from '@/components/RecipeCard';
import RecipeModal from '@/components/RecipeModal';
import SearchBar from '@/components/SearchBar';
import CategoryFilter from '@/components/CategoryFilter';
import RefreshButton from '@/components/RefreshButton';
import LoadingGrid from '@/components/LoadingGrid';
import EmptyState from '@/components/EmptyState';
import type { Recipe } from '@/lib/types';

export default function HomePage() {
  const {
    categories,
    filteredRecipes,
    isLoading,
    error,
    searchQuery,
    activeCategory,
    setSearchQuery,
    setActiveCategory,
    refresh,
  } = useRecipes();

  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

      {/* Header */}
      <header className="mb-10 text-center select-none">
        <div className="inline-flex items-center gap-3 mb-4">
          <div className="h-px w-16 bg-gold opacity-40" />
          <span className="text-gold text-xl" aria-hidden="true">✦</span>
          <div className="h-px w-16 bg-gold opacity-40" />
        </div>
        <h1
          className="text-5xl sm:text-6xl font-semibold text-brown tracking-tight leading-tight mb-2"
          style={{ fontFamily: 'var(--font-playfair), Georgia, serif' }}
        >
          My Recipe Journal
        </h1>
        <p className="text-brown-muted text-lg" style={{ fontFamily: 'var(--font-lora), Georgia, serif' }}>
          A little collection of kitchen adventures
        </p>
        <div className="mt-5 mx-auto w-24 h-px bg-gold opacity-40" />
      </header>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 mb-4">
        <SearchBar value={searchQuery} onChange={setSearchQuery} />
        <div className="flex items-center gap-2 sm:ml-auto">
          <RefreshButton onClick={refresh} isLoading={isLoading} />
        </div>
      </div>

      {/* Category filter */}
      <CategoryFilter
        categories={['All', ...categories]}
        active={activeCategory}
        onChange={setActiveCategory}
      />

      {/* Error */}
      {error && (
        <div
          className="mt-5 rounded-journal border px-4 py-3 text-sm"
          style={{
            backgroundColor: '#f0dbb8',
            borderColor: 'rgba(193,127,59,0.3)',
            color: '#6b4c30',
            fontFamily: 'var(--font-lora), Georgia, serif',
          }}
        >
          {error}
        </div>
      )}

      {/* Recipe grid */}
      <section className="mt-6">
        {isLoading ? (
          <LoadingGrid />
        ) : filteredRecipes.length === 0 ? (
          <EmptyState searchQuery={searchQuery} category={activeCategory} />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <RecipeCard
                key={recipe.id}
                recipe={recipe}
                onClick={() => setSelectedRecipe(recipe)}
              />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="mt-16 text-center">
        <div className="inline-flex items-center gap-3">
          <div className="h-px w-12 bg-gold opacity-30" />
          <span className="text-brown-muted text-xs" style={{ fontFamily: 'var(--font-lora), Georgia, serif' }}>
            {filteredRecipes.length} {filteredRecipes.length === 1 ? 'recipe' : 'recipes'}
          </span>
          <div className="h-px w-12 bg-gold opacity-30" />
        </div>
      </footer>

      {/* Modal */}
      {selectedRecipe && (
        <RecipeModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}
    </main>
  );
}
