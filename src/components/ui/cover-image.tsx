import { ImageIcon } from "lucide-react";
import Image from "next/image";

/**
 * Gambar dari Supabase Storage, atau placeholder studio bergaya dot-grid
 * bila URL belum diisi lewat admin.
 * Elemen induk menentukan ukuran (mis. aspect-[16/10]) dan harus `relative`.
 */
export function CoverImage({
  src,
  alt,
  placeholder,
  sizes,
  priority = false,
}: {
  src: string | null | undefined;
  alt: string;
  placeholder: string;
  sizes: string;
  priority?: boolean;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
      />
    );
  }

  return (
    <div className="relative flex size-full flex-col items-center justify-center gap-2.5 overflow-hidden bg-surface-2 text-sm text-muted">
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,var(--accent-secondary-soft),transparent_62%)]"
      />
      <span className="relative inline-flex size-10 items-center justify-center rounded-xl border border-border/80 bg-surface/80 text-muted">
        <ImageIcon aria-hidden="true" className="size-4" strokeWidth={1.6} />
      </span>
      <span className="relative text-xs font-medium tracking-wide">
        {placeholder}
      </span>
    </div>
  );
}
