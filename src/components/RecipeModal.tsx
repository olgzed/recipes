'use client';

import { useEffect, useRef } from 'react';
import type { Recipe } from '@/lib/types';
import { CATEGORY_EMOJIS, FAFF_EMOJIS } from '@/lib/types';

interface RecipeModalProps {
  recipe: Recipe;
  onClose: () => void;
}

function StarRating({ rating }: { rating: number }) {
  const filled = Math.round(rating);
  return (
    <span className="tracking-tight" aria-label={`${rating} out of 10`}>
      {Array.from({ length: 10 }, (_, i) => (
        <span key={i} className="text-base" style={{ color: i < filled ? '#c17f3b' : '#e0c9a6' }}>
          {i < filled ? '★' : '☆'}
        </span>
      ))}
    </span>
  );
}

function MetaChip({ icon, label, value }: { icon: string; label: string; value: string }) {
  return (
    <span
      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm"
      style={{
        backgroundColor: '#f5ede0',
        border: '1px solid rgba(240,219,184,0.8)',
        color: '#6b4c30',
        fontFamily: 'var(--font-lora), Georgia, serif',
      }}
    >
      <span aria-hidden="true">{icon}</span>
      <span style={{ color: '#8c6e52' }}>{label}:</span>
      <span className="font-medium">{value}</span>
    </span>
  );
}

export default function RecipeModal({ recipe, onClose }: RecipeModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
  }, []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const categoryEmoji = CATEGORY_EMOJIS[recipe.category] ?? '🍴';
  const faffEmoji = FAFF_EMOJIS[recipe.faffAmount] ?? '';

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
      style={{
        backgroundColor: 'rgba(61,43,26,0.55)',
        backdropFilter: 'blur(4px)',
        animation: 'backdropFadeIn 200ms ease-out forwards',
      }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={recipe.name}
    >
      {/* Panel */}
      <div
        className="journal-scroll relative w-full sm:max-w-2xl max-h-[92vh] sm:max-h-[88vh] overflow-y-auto rounded-t-journal sm:rounded-journal"
        style={{
          backgroundColor: '#fffdf5',
          boxShadow: '0 8px 48px rgba(61,43,26,0.24)',
          animation: 'modalSlideUp 280ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
        }}
      >

        {/* Close button */}
        <button
          ref={closeRef}
          onClick={onClose}
          aria-label="Close recipe"
          className="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full transition-colors"
          style={{ backgroundColor: 'rgba(61,43,26,0.08)', color: '#3d2b1a' }}
          onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(61,43,26,0.16)')}
          onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.backgroundColor = 'rgba(61,43,26,0.08)')}
        >
          <span aria-hidden="true" className="text-lg leading-none">✕</span>
        </button>

        {/* Header band */}
        <div
          className="px-6 pt-6 pb-5"
          style={{ borderBottom: '1px solid rgba(240,219,184,0.6)' }}
        >
          {/* Category label */}
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl" aria-hidden="true">{categoryEmoji}</span>
            <span
              className="text-xs font-medium tracking-widest uppercase px-2 py-0.5 rounded-full"
              style={{
                backgroundColor: 'rgba(193,127,59,0.12)',
                color: '#c17f3b',
                fontFamily: 'var(--font-lora), Georgia, serif',
              }}
            >
              {recipe.category}
            </span>
          </div>

          {/* Title */}
          <h2
            className="text-3xl sm:text-4xl font-semibold leading-tight mb-4 pr-8"
            style={{ color: '#3d2b1a', fontFamily: 'var(--font-playfair), Georgia, serif' }}
          >
            {recipe.name}
          </h2>

          {/* Star rating */}
          {recipe.rating !== null && (
            <div className="flex items-center gap-2 mb-4">
              <StarRating rating={recipe.rating} />
              <span
                className="text-sm"
                style={{ color: '#8c6e52', fontFamily: 'var(--font-lora), Georgia, serif' }}
              >
                {recipe.rating}/10
              </span>
            </div>
          )}

          {/* Meta chips */}
          <div className="flex flex-wrap gap-2">
            {recipe.prepTime && (
              <MetaChip icon="🔪" label="Prep" value={recipe.prepTime} />
            )}
            {recipe.totalTime && (
              <MetaChip icon="⏱" label="Total" value={recipe.totalTime} />
            )}
            {recipe.faffAmount && (
              <MetaChip icon={faffEmoji} label="Faff" value={recipe.faffAmount} />
            )}
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-6">

          {/* Ingredients */}
          {recipe.ingredients.length > 0 && (
            <section>
              <h3
                className="text-xl font-semibold mb-3 flex items-center gap-2"
                style={{ color: '#3d2b1a', fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                <span className="text-gold text-lg" aria-hidden="true">✦</span>
                Ingredients
              </h3>
              <ul className="space-y-2">
                {recipe.ingredients.map((ing, i) => (
                  <li
                    key={i}
                    className="flex items-start gap-2.5 text-sm leading-relaxed"
                    style={{ color: '#6b4c30', fontFamily: 'var(--font-lora), Georgia, serif' }}
                  >
                    <span
                      className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                      style={{ backgroundColor: '#c17f3b' }}
                      aria-hidden="true"
                    />
                    {ing}
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Divider */}
          {recipe.ingredients.length > 0 && recipe.instructions.length > 0 && (
            <div className="h-px" style={{ backgroundColor: 'rgba(240,219,184,0.8)' }} />
          )}

          {/* Instructions */}
          {recipe.instructions.length > 0 && (
            <section>
              <h3
                className="text-xl font-semibold mb-3 flex items-center gap-2"
                style={{ color: '#3d2b1a', fontFamily: 'var(--font-playfair), Georgia, serif' }}
              >
                <span className="text-gold text-lg" aria-hidden="true">✦</span>
                Method
              </h3>
              {recipe.instructions.length === 1 ? (
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: '#6b4c30', fontFamily: 'var(--font-lora), Georgia, serif' }}
                >
                  {recipe.instructions[0]}
                </p>
              ) : (
                <ol className="space-y-4">
                  {recipe.instructions.map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span
                        className="text-lg font-semibold leading-snug flex-shrink-0 w-6"
                        style={{ color: '#c17f3b', fontFamily: 'var(--font-playfair), Georgia, serif' }}
                      >
                        {i + 1}.
                      </span>
                      <p
                        className="text-sm leading-relaxed"
                        style={{ color: '#6b4c30', fontFamily: 'var(--font-lora), Georgia, serif' }}
                      >
                        {step}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </section>
          )}

          {/* Notes */}
          {recipe.notes && (
            <>
              <div className="h-px" style={{ backgroundColor: 'rgba(240,219,184,0.8)' }} />
              <section>
                <h3
                  className="text-xl font-semibold mb-3 flex items-center gap-2"
                  style={{ color: '#3d2b1a', fontFamily: 'var(--font-playfair), Georgia, serif' }}
                >
                  <span className="text-gold text-lg" aria-hidden="true">✦</span>
                  Notes
                </h3>
                <p
                  className="text-sm leading-relaxed italic"
                  style={{ color: '#8c6e52', fontFamily: 'var(--font-lora), Georgia, serif' }}
                >
                  {recipe.notes}
                </p>
              </section>
            </>
          )}

          {/* Date footer */}
          <div
            className="pt-2 text-xs"
            style={{
              borderTop: '1px solid rgba(240,219,184,0.6)',
              color: '#8c6e52',
              fontFamily: 'var(--font-lora), Georgia, serif',
            }}
          >
            Added{' '}
            {new Date(recipe.dateAdded).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
