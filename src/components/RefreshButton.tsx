interface RefreshButtonProps {
  onClick: () => void;
  isLoading: boolean;
}

export default function RefreshButton({ onClick, isLoading }: RefreshButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={isLoading}
      aria-label="Refresh recipes"
      title="Refresh recipes from Notion"
      className="w-9 h-9 flex items-center justify-center rounded-journal transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      style={{
        backgroundColor: '#f5ede0',
        border: '1px solid rgba(240,219,184,0.9)',
        color: '#8c6e52',
      }}
      onMouseEnter={(e) => {
        if (!isLoading) {
          (e.currentTarget as HTMLElement).style.color = '#c17f3b';
          (e.currentTarget as HTMLElement).style.borderColor = 'rgba(193,127,59,0.5)';
        }
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.color = '#8c6e52';
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(240,219,184,0.9)';
      }}
    >
      <span
        aria-hidden="true"
        className={`text-base leading-none block ${isLoading ? 'animate-spin' : ''}`}
        style={{ display: 'inline-block' }}
      >
        ↻
      </span>
    </button>
  );
}
