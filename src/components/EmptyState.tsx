interface EmptyStateProps {
  searchQuery: string;
  category: string;
}

export default function EmptyState({ searchQuery, category }: EmptyStateProps) {
  const isFiltered = searchQuery.trim() || category !== 'All';

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <span className="text-6xl mb-5" style={{ opacity: 0.4 }} aria-hidden="true">
        {isFiltered ? '🔍' : '📒'}
      </span>
      <h2
        className="text-2xl font-semibold mb-2"
        style={{ color: '#3d2b1a', fontFamily: 'var(--font-playfair), Georgia, serif' }}
      >
        {isFiltered ? 'Nothing found' : 'The journal is empty'}
      </h2>
      <p
        className="text-base max-w-xs leading-relaxed"
        style={{ color: '#8c6e52', fontFamily: 'var(--font-lora), Georgia, serif' }}
      >
        {isFiltered
          ? `No recipes matched "${searchQuery || category}". Try a different search or filter.`
          : 'Add your first recipe to the Notion database and it will appear here.'}
      </p>
    </div>
  );
}
