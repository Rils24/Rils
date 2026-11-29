import { Container } from "@/components/ui/container";

export default function ProjectDetailLoading() {
  return (
    <Container className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="h-5 w-32 animate-pulse rounded bg-surface-2" />
      <div className="mt-8 max-w-4xl space-y-4">
        <div className="h-5 w-28 animate-pulse rounded-full bg-surface-2" />
        <div className="h-14 w-3/4 animate-pulse rounded-xl bg-surface-2" />
        <div className="h-6 w-full max-w-2xl animate-pulse rounded-lg bg-surface-2/80" />
      </div>
      <div className="mt-12 aspect-[16/9] animate-pulse rounded-2xl border border-border/80 bg-surface-2" />
    </Container>
  );
}

