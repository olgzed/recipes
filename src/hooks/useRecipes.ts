'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import type { Recipe, RecipesApiResponse } from '@/lib/types';

interface UseRecipesReturn {
  recipes: Recipe[];
  categories: string[];
  filteredRecipes: Recipe[];
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
  activeCategory: string;
  setSearchQuery: (q: string) => void;
  setActiveCategory: (c: string) => void;
  refresh: () => void;
}

export function useRecipes(): UseRecipesReturn {
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [refreshTick, setRefreshTick] = useState(0);

  const fetchRecipes = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/recipes');
      if (!res.ok) {
        const body = await res.json();
        throw new Error((body as { error?: string }).error ?? 'Unknown error');
      }
      const data: RecipesApiResponse = await res.json();
      setRecipes(data.recipes);
      setCategories(data.categories);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchRecipes();
  }, [fetchRecipes, refreshTick]);

  const refresh = useCallback(() => setRefreshTick((n) => n + 1), []);

  const filteredRecipes = useMemo(() => {
    let list = recipes;
    if (activeCategory !== 'All') {
      list = list.filter((r) => r.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.notes.toLowerCase().includes(q) ||
          r.ingredients.some((i) => i.toLowerCase().includes(q))
      );
    }
    return list;
  }, [recipes, activeCategory, searchQuery]);

  return {
    recipes,
    categories,
    filteredRecipes,
    isLoading,
    error,
    searchQuery,
    activeCategory,
    setSearchQuery,
    setActiveCategory,
    refresh,
  };
}
