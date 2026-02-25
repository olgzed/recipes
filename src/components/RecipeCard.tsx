'use client';

import type { Recipe } from '@/lib/types';
import { CATEGORY_EMOJIS, FAFF_EMOJIS } from '@/lib/types';

interface RecipeCardProps {
  recipe: Recipe;
  onClick: () => void;
}

function StarRating({ rating }: { rating: number }) {
  const filled = Math.round(rating);
  return (
    <span className="text-xs tracking-tight" aria-label={`${rating} out of 10`}>
      {Array.from({ length: 10 }, (_, i) => (
        <span
          key={i}
          style={{ color: i < filled ? '#c17f3b' : '#e0c9a6' }}
        >
          {i < filled ? '★' : '☆'}
        </span>
      ))}
    </span>
  );
}

export default function RecipeCard({ recipe, onClick }: RecipeCardProps) {
  const categoryEmoji = CATEGORY_EMOJIS[recipe.category] ?? '🍴';
  const faffEmoji = FAFF_EMOJIS[recipe.faffAmount] ?? '';

  return (
    <article
      onClick={onClick}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
      role="button"
      tabIndex={0}
      aria-label={`Open ${recipe.name}`}
      className="group relative cursor-pointer rounded-journal overflow-hidden transition-all duration-200 card-texture card-margin-line"
      style={{
        backgroundColor: '#f5ede0',
        boxShadow: '0 2px 12px rgba(61,43,26,0.08)',
        border: '1px solid rgba(240,219,184,0.8)',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(-3px)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 28px rgba(61,43,26,0.14)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 2px 12px rgba(61,43,26,0.08)';
      }}
    >
      {/* Hole-punch decoration */}
      <div className="absolute top-4 right-4 flex flex-col gap-2" aria-hidden="true">
        {[0, 1].map((i) => (
          <div
            key={i}
            className="w-3 h-3 rounded-full"
            style={{
              backgroundColor: '#fffdf5',
              border: '1px solid rgba(193,127,59,0.25)',
              boxShadow: 'inset 0 1px 2px rgba(61,43,26,0.1)',
            }}
          />
        ))}
      </div>

      <div className="p-5 pr-10">
        {/* Category pill */}
        <div className="flex items-center gap-1.5 mb-3">
          <span className="text-lg leading-none" aria-hidden="true">{categoryEmoji}</span>
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: 'rgba(193,127,59,0.12)',
              color: '#c17f3b',
              fontFamily: 'var(--font-lora), Georgia, serif',
            }}
          >
            {recipe.category}
          </span>
        </div>

        {/* Recipe name */}
        <h2
          className="text-xl font-semibold leading-snug mb-3 line-clamp-2"
          style={{
            color: '#3d2b1a',
            fontFamily: 'var(--font-playfair), Georgia, serif',
          }}
        >
          {recipe.name}
        </h2>

        {/* Divider */}
        <div className="h-px mb-3" style={{ backgroundColor: 'rgba(193,127,59,0.2)' }} />

        {/* Star rating */}
        {recipe.rating !== null && (
          <div className="flex items-center gap-2 mb-2">
            <StarRating rating={recipe.rating} />
            <span
              className="text-xs"
              style={{ color: '#8c6e52', fontFamily: 'var(--font-lora), Georgia, serif' }}
            >
              {recipe.rating}/10
            </span>
          </div>
        )}

        {/* Meta row */}
        <div
          className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs mt-2"
          style={{ color: '#8c6e52', fontFamily: 'var(--font-lora), Georgia, serif' }}
        >
          {recipe.totalTime && (
            <span className="flex items-center gap-1">
              <span aria-hidden="true">⏱</span>
              {recipe.totalTime}
            </span>
          )}
          {recipe.prepTime && (
            <span className="flex items-center gap-1">
              <span aria-hidden="true">🔪</span>
              Prep {recipe.prepTime}
            </span>
          )}
          {recipe.faffAmount && (
            <span className="flex items-center gap-1">
              <span aria-hidden="true">{faffEmoji}</span>
              {recipe.faffAmount} faff
            </span>
          )}
        </div>

        {/* Ingredients preview */}
        {recipe.ingredients.length > 0 && (
          <p
            className="mt-3 text-xs leading-relaxed line-clamp-2"
            style={{ color: '#8c6e52', fontFamily: 'var(--font-lora), Georgia, serif' }}
          >
            {recipe.ingredients.slice(0, 4).join(', ')}
            {recipe.ingredients.length > 4 && ` +${recipe.ingredients.length - 4} more`}
          </p>
        )}

        {/* Tap hint */}
        <div
          className="mt-4 text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          style={{ color: '#c17f3b', fontFamily: 'var(--font-lora), Georgia, serif' }}
          aria-hidden="true"
        >
          Tap to open recipe →
        </div>
      </div>
    </article>
  );
}
