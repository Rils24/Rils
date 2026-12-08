"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";
import type { ComponentProps } from "react";

/*
 * next-themes menyisipkan <script> inline untuk memasang tema sebelum paint.
 * Script itu hanya berguna di HTML dari server. Bila provider dirender ulang
 * di browser (mis. layout di-remount), React 19 memperingatkan "Encountered a
 * script tag…". Di browser script diberi type non-JS sehingga dianggap blok
 * data; perbedaan atribut saat hydration diredam oleh suppressHydrationWarning
 * yang sudah dipasang next-themes pada script tersebut.
 */
const scriptProps =
  typeof window === "undefined" ? undefined : { type: "application/json" };

export function ThemeProvider(
  props: ComponentProps<typeof NextThemesProvider>,
) {
  return <NextThemesProvider scriptProps={scriptProps} {...props} />;
}
