interface SearchBarProps {
  value: string;
  onChange: (v: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <div className="relative flex-1 max-w-sm">
      <span
        className="absolute left-3 top-1/2 -translate-y-1/2 text-sm select-none"
        style={{ color: '#8c6e52' }}
        aria-hidden="true"
      >
        🔍
      </span>
      <input
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search recipes or ingredients…"
        aria-label="Search recipes"
        className="w-full pl-9 pr-4 py-2 rounded-journal text-sm transition-colors"
        style={{
          backgroundColor: '#f5ede0',
          border: '1px solid rgba(240,219,184,0.9)',
          color: '#3d2b1a',
          fontFamily: 'var(--font-lora), Georgia, serif',
          outline: 'none',
        }}
        onFocus={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(193,127,59,0.6)';
          (e.currentTarget as HTMLElement).style.boxShadow = '0 0 0 3px rgba(193,127,59,0.12)';
        }}
        onBlur={(e) => {
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(240,219,184,0.9)';
          (e.currentTarget as HTMLElement).style.boxShadow = 'none';
        }}
      />
    </div>
  );
}
