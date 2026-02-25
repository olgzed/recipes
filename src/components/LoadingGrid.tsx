export default function LoadingGrid() {
  return (
    <div className="text-center py-16" aria-label="Opening the journal..." aria-busy="true">
      <div className="inline-flex flex-col items-center gap-4">
        <span className="text-5xl" style={{ animation: 'shimmer 1.8s ease-in-out infinite' }} aria-hidden="true">
          📖
        </span>
        <p
          className="text-lg"
          style={{ color: '#8c6e52', fontFamily: 'var(--font-lora), Georgia, serif', fontStyle: 'italic' }}
        >
          Opening the journal…
        </p>
        {/* Animated dots */}
        <div className="flex gap-1.5">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="w-1.5 h-1.5 rounded-full"
              style={{
                backgroundColor: '#c17f3b',
                animation: `shimmer 1.2s ease-in-out ${i * 0.2}s infinite`,
              }}
            />
          ))}
        </div>
      </div>

      {/* Skeleton grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-journal overflow-hidden"
            style={{
              backgroundColor: '#f5ede0',
              border: '1px solid rgba(240,219,184,0.8)',
              animation: `shimmer 1.8s ease-in-out ${i * 0.1}s infinite`,
            }}
          >
            <div className="p-5 space-y-3">
              <div
                className="h-4 rounded-full"
                style={{ backgroundColor: 'rgba(240,219,184,0.8)', width: '40%' }}
              />
              <div
                className="h-6 rounded-full"
                style={{ backgroundColor: 'rgba(240,219,184,0.9)', width: '80%' }}
              />
              <div
                className="h-px"
                style={{ backgroundColor: 'rgba(193,127,59,0.15)' }}
              />
              <div
                className="h-3 rounded-full"
                style={{ backgroundColor: 'rgba(240,219,184,0.7)', width: '60%' }}
              />
              <div
                className="h-3 rounded-full"
                style={{ backgroundColor: 'rgba(240,219,184,0.6)', width: '90%' }}
              />
              <div
                className="h-3 rounded-full"
                style={{ backgroundColor: 'rgba(240,219,184,0.6)', width: '70%' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
