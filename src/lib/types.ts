export interface Recipe {
  id: string;
  name: string;
  category: string;
  ingredients: string[];
  instructions: string[];
  prepTime: string;
  totalTime: string;
  faffAmount: string;
  rating: number | null;
  notes: string;
  dateAdded: string;
}

export type FaffLevel = 'Low' | 'Medium' | 'High' | 'Very High';

export interface RecipesApiResponse {
  recipes: Recipe[];
  categories: string[];
}

export const CATEGORY_EMOJIS: Record<string, string> = {
  Breakfast: '🍳',
  Lunch: '🥗',
  Dinner: '🍽️',
  Dessert: '🍰',
  Snack: '🍎',
  Other: '🍴',
};

export const FAFF_EMOJIS: Record<string, string> = {
  Low: '🟢',
  Medium: '🟡',
  High: '🟠',
  'Very High': '🔴',
};
