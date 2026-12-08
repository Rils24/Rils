"use client";

/*
 * <script> inline yang hanya perlu berjalan dari HTML server (sebelum
 * hydration). Bila dirender ulang di browser, React 19 memperingatkan
 * "Encountered a script tag…"; karena itu di browser diberi type non-JS
 * (blok data) dan perbedaan atribut saat hydration diredam.
 */
export function InlineScript({ code }: { code: string }) {
  return (
    <script
      type={typeof window === "undefined" ? undefined : "application/json"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
