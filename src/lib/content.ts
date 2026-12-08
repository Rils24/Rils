import type { Locale } from "@/i18n/routing";

function isFilled(value: unknown) {
  if (value == null) return false;
  if (typeof value === "string") return value.trim().length > 0;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

/**
 * Pilih versi bahasa dari kolom berpasangan `_id` / `_en`.
 * Bila versi Inggris kosong, tampilkan versi Indonesia (sesuai PRD).
 *
 *   localized(locale, project.title_id, project.title_en)
 */
export function localized<T>(
  locale: Locale | string,
  idValue: T,
  enValue: T | null | undefined,
): T {
  return locale === "en" && isFilled(enValue) ? (enValue as T) : idValue;
}

/**
 * Atribut link "Unduh CV". File CV ada di domain Supabase, dan browser
 * mengabaikan atribut `download` untuk file lintas domain: PDF terbuka di tab
 * yang sama dan pengunjung meninggalkan website. Untuk file Supabase Storage,
 * `?download=<nama>` membuat server mengirim `Content-Disposition: attachment`
 * sehingga file langsung terunduh. URL lain dibuka di tab baru.
 */
export function cvLinkProps(url: string, ownerName: string) {
  const fileName = `CV-${ownerName.trim().replace(/[^\p{L}\p{N}]+/gu, "-")}.pdf`;
  if (url.includes("/storage/v1/object/public/")) {
    const href = new URL(url);
    href.searchParams.set("download", fileName);
    return { href: href.toString(), download: fileName };
  }
  return { href: url, target: "_blank", rel: "noopener noreferrer" };
}
