"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";

/**
 * Baris email langsung pada banner CTA dengan tombol salin 1-klik.
 */
export function CopyEmailRow({
  email,
  copyLabel,
  copiedLabel,
}: {
  email: string;
  copyLabel: string;
  copiedLabel: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: biarkan pengguna menyalin manual lewat tautan mailto.
    }
  }

  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-border/90 bg-surface px-3 py-1.5 shadow-xs transition-colors duration-200 hover:border-foreground/25 dark:ring-1 dark:ring-white/[0.04] dark:ring-inset">
      <a
        href={`mailto:${email}`}
        className="flex min-h-9 min-w-0 flex-1 items-center gap-2.5 text-xs font-medium text-foreground/90 transition-colors hover:text-foreground sm:text-sm"
      >
        <Mail
          aria-hidden="true"
          className="size-4 shrink-0 text-muted"
          strokeWidth={1.8}
        />
        <span className="truncate">{email}</span>
      </a>

      <button
        type="button"
        onClick={handleCopy}
        aria-label={`${copyLabel}: ${email}`}
        className={`inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent active:scale-95 ${
          copied
            ? "border-accent-secondary bg-accent-secondary text-white"
            : "border-border bg-surface-2 text-foreground/90 hover:border-foreground/30 hover:text-foreground"
        }`}
      >
        {copied ? (
          <Check aria-hidden="true" className="size-3.5" />
        ) : (
          <Copy aria-hidden="true" className="size-3.5" />
        )}
        <span>{copied ? copiedLabel : copyLabel}</span>
      </button>
      <span className="sr-only" aria-live="polite">
        {copied ? copiedLabel : ""}
      </span>
    </div>
  );
}
