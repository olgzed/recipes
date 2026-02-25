import { NextResponse } from 'next/server';
import { fetchAllRecipes } from '@/lib/notion';
import type { RecipesApiResponse } from '@/lib/types';

export const dynamic = 'force-dynamic';

export async function GET(): Promise<NextResponse> {
  try {
    const recipes = await fetchAllRecipes();

    const categories = Array.from(
      new Set(recipes.map((r) => r.category))
    ).sort();

    const body: RecipesApiResponse = { recipes, categories };
    return NextResponse.json(body);
  } catch (err) {
    console.error('[/api/recipes] Notion fetch error:', err);
    return NextResponse.json(
      { error: 'Failed to load recipes. Please try again.' },
      { status: 500 }
    );
  }
}
