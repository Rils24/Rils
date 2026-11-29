import { Container } from "@/components/ui/container";

export default function ContactLoading() {
  return (
    <Container className="grid gap-12 pt-32 pb-20 md:pt-40 md:pb-28 lg:grid-cols-12">
      <div className="space-y-4 lg:col-span-5">
        <div className="h-6 w-28 animate-pulse rounded-full bg-surface-2" />
        <div className="h-14 w-5/6 animate-pulse rounded-xl bg-surface-2" />
        <div className="h-5 w-full max-w-md animate-pulse rounded-lg bg-surface-2/80" />
      </div>
      <div className="rounded-2xl border border-border/80 bg-surface p-6 sm:p-8 lg:col-span-6 lg:col-start-7">
        <div className="space-y-6">
          <div className="h-12 w-full animate-pulse rounded-xl bg-surface-2" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-surface-2" />
          <div className="h-36 w-full animate-pulse rounded-xl bg-surface-2" />
          <div className="h-12 w-40 animate-pulse rounded-full bg-surface-2" />
        </div>
      </div>
    </Container>
  );
}

