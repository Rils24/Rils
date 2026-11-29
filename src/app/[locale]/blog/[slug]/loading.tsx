import { Container } from "@/components/ui/container";

export default function BlogDetailLoading() {
  return (
    <Container size="narrow" className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="h-5 w-28 animate-pulse rounded bg-surface-2" />
      <div className="mt-8 space-y-4">
        <div className="h-4 w-44 animate-pulse rounded bg-surface-2" />
        <div className="h-12 w-5/6 animate-pulse rounded-xl bg-surface-2" />
        <div className="h-6 w-full animate-pulse rounded-lg bg-surface-2/80" />
      </div>
      <div className="mt-10 aspect-[16/9] animate-pulse rounded-2xl border border-border/80 bg-surface-2" />
      <div className="mt-12 space-y-3">
        <div className="h-4 w-full animate-pulse rounded bg-surface-2/80" />
        <div className="h-4 w-11/12 animate-pulse rounded bg-surface-2/80" />
        <div className="h-4 w-4/5 animate-pulse rounded bg-surface-2/80" />
      </div>
    </Container>
  );
}

