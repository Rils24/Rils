export default function AdminPanelLoading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="Memuat halaman">
      <div className="flex items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="h-8 w-44 animate-pulse rounded-lg bg-surface-2" />
          <div className="h-4 w-28 animate-pulse rounded bg-surface-2/80" />
        </div>
        <div className="h-10 w-36 animate-pulse rounded-full bg-surface-2" />
      </div>

      <div className="overflow-hidden rounded-2xl border border-border bg-surface">
        <div className="border-b border-border px-5 py-3.5">
          <div className="h-4 w-2/3 animate-pulse rounded bg-surface-2" />
        </div>
        <div className="divide-y divide-border">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="flex items-center justify-between px-5 py-4">
              <div className="h-4 w-1/3 animate-pulse rounded bg-surface-2" />
              <div className="h-4 w-24 animate-pulse rounded bg-surface-2/70" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

