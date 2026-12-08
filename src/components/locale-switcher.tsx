"use client";

import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { saveLocaleScroll } from "@/lib/locale-scroll";

export function LocaleSwitcher() {
  const t = useTranslations("Common");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale || isPending) return;
    // /id → /en melewati root layout `[locale]`, jadi selalu full page load;
    // simpan posisi baca agar halaman baru kembali ke tempat yang sama.
    saveLocaleScroll();
    // next-intl menyimpan pilihan ini di cookie NEXT_LOCALE.
    startTransition(() =>
      router.replace(
        // Bawa #hash (mis. /#projects) agar tidak hilang.
        `${pathname}${window.location.search}${window.location.hash}`,
        { locale: next, scroll: false },
      ),
    );
  }

  return (
    <div
      role="group"
      aria-label={t("switchLanguage")}
      aria-busy={isPending}
      className={`inline-flex h-10 items-center rounded-full border border-border bg-surface/90 p-1 text-xs font-semibold tracking-wider transition-opacity ${
        isPending ? "opacity-75" : ""
      }`}
    >
      {routing.locales.map((l) => (
        <button
          key={l}
          type="button"
          lang={l}
          aria-pressed={l === locale}
          disabled={isPending}
          onClick={() => switchTo(l)}
          className="h-full cursor-pointer rounded-full px-3 text-muted uppercase transition-colors duration-150 hover:text-foreground disabled:cursor-wait aria-pressed:bg-accent-solid aria-pressed:text-accent-foreground"
        >
          {l}
        </button>
      ))}
    </div>
  );
}
