import { Container } from "@/components/ui/container";

export default function BlogLoading() {
  return (
    <Container className="pt-32 pb-20 md:pt-40 md:pb-28">
      <div className="mb-12 max-w-2xl space-y-4">
        <div className="h-6 w-28 animate-pulse rounded-full bg-surface-2" />
        <div className="h-12 w-52 animate-pulse rounded-xl bg-surface-2" />
        <div className="h-5 w-full max-w-lg animate-pulse rounded-lg bg-surface-2/80" />
      </div>

      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="overflow-hidden rounded-2xl border border-border/80 bg-surface"
          >
            <div className="aspect-[16/10] animate-pulse bg-surface-2" />
            <div className="space-y-3 p-6">
              <div className="h-3.5 w-32 animate-pulse rounded bg-surface-2" />
              <div className="h-6 w-4/5 animate-pulse rounded bg-surface-2" />
              <div className="h-4 w-full animate-pulse rounded bg-surface-2/70" />
            </div>
          </div>
        ))}
      </div>
    </Container>
  );
}

