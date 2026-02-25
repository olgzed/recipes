import { CATEGORY_EMOJIS } from '@/lib/types';

interface CategoryFilterProps {
  categories: string[];
  active: string;
  onChange: (c: string) => void;
}

export default function CategoryFilter({ categories, active, onChange }: CategoryFilterProps) {
  return (
    <nav className="flex flex-wrap gap-2 mb-2" aria-label="Filter by category">
      {categories.map((cat) => {
        const isActive = active === cat;
        const emoji = cat === 'All' ? '📖' : (CATEGORY_EMOJIS[cat] ?? '🍴');
        return (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            aria-pressed={isActive}
            className="flex items-center gap-1.5 px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-150"
            style={{
              fontFamily: 'var(--font-lora), Georgia, serif',
              backgroundColor: isActive ? '#3d2b1a' : '#f5ede0',
              color: isActive ? '#fffdf5' : '#8c6e52',
              border: isActive
                ? '1px solid #3d2b1a'
                : '1px solid rgba(240,219,184,0.9)',
              boxShadow: isActive ? '0 1px 4px rgba(61,43,26,0.2)' : 'none',
            }}
            onMouseEnter={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#f0dbb8';
                (e.currentTarget as HTMLElement).style.color = '#3d2b1a';
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive) {
                (e.currentTarget as HTMLElement).style.backgroundColor = '#f5ede0';
                (e.currentTarget as HTMLElement).style.color = '#8c6e52';
              }
            }}
          >
            <span aria-hidden="true">{emoji}</span>
            {cat}
          </button>
        );
      })}
    </nav>
  );
}
