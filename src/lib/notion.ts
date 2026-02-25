import { Client } from '@notionhq/client';
import type {
  PageObjectResponse,
  RichTextItemResponse,
} from '@notionhq/client/build/src/api-endpoints';
import type { Recipe } from './types';

export const notion = new Client({
  auth: process.env.NOTION_TOKEN,
});

const DATABASE_ID = process.env.NOTION_DATABASE_ID as string;

function richTextToPlain(rt: RichTextItemResponse[]): string {
  return rt.map((chunk) => chunk.plain_text).join('');
}

function parseInstructions(text: string): string[] {
  if (!text.trim()) return [];
  // Split by newlines first; fall back to keeping as one block
  const lines = text.split('\n').map((l) => l.trim()).filter(Boolean);
  return lines.length > 1 ? lines : [text.trim()];
}

function parseIngredients(text: string): string[] {
  if (!text.trim()) return [];
  // Try newline split first, then comma split
  const byNewline = text.split('\n').map((l) => l.trim()).filter(Boolean);
  if (byNewline.length > 1) return byNewline;
  return text.split(',').map((s) => s.trim()).filter(Boolean);
}

export async function fetchAllRecipes(): Promise<Recipe[]> {
  const response = await notion.databases.query({
    database_id: DATABASE_ID,
    sorts: [{ timestamp: 'created_time', direction: 'descending' }],
  });

  const pages = response.results as PageObjectResponse[];

  return pages.map((page): Recipe => {
    const props = page.properties;

    const name =
      props['Name']?.type === 'title'
        ? richTextToPlain(props['Name'].title)
        : 'Untitled';

    const category =
      props['Category']?.type === 'select'
        ? (props['Category'].select?.name ?? 'Other')
        : 'Other';

    const ingredientsText =
      props['Ingredients']?.type === 'rich_text'
        ? richTextToPlain(props['Ingredients'].rich_text)
        : '';

    const instructionsText =
      props['Instructions']?.type === 'rich_text'
        ? richTextToPlain(props['Instructions'].rich_text)
        : '';

    const prepTime =
      props['Prep Time']?.type === 'rich_text'
        ? richTextToPlain(props['Prep Time'].rich_text)
        : '';

    const totalTime =
      props['Time']?.type === 'rich_text'
        ? richTextToPlain(props['Time'].rich_text)
        : '';

    const faffAmount =
      props['Faff Amount']?.type === 'select'
        ? (props['Faff Amount'].select?.name ?? '')
        : '';

    const rating =
      props['Rating']?.type === 'number'
        ? props['Rating'].number
        : null;

    const notes =
      props['Notes']?.type === 'rich_text'
        ? richTextToPlain(props['Notes'].rich_text)
        : '';

    const dateAdded =
      props['Date Added']?.type === 'created_time'
        ? props['Date Added'].created_time
        : page.created_time;

    return {
      id: page.id,
      name,
      category,
      ingredients: parseIngredients(ingredientsText),
      instructions: parseInstructions(instructionsText),
      prepTime,
      totalTime,
      faffAmount,
      rating,
      notes,
      dateAdded,
    };
  });
}
