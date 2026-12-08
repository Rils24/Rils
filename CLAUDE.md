@AGENTS.md

# Proyek

- Spesifikasi: `PRD.md` (kerjakan per fase, berhenti di akhir tiap fase untuk konfirmasi). Data awal: `CONTENT.md`.
- Status: Fase 1–6 selesai di kode. Tersisa: deploy Vercel, konten asli (foto, CV, GitHub/IG, tech stack), domain.
- SEO: `pageMetadata()` di `src/lib/seo.ts` untuk setiap halaman publik (canonical + hreflang + OG); `siteUrl()` memakai NEXT_PUBLIC_SITE_URL → VERCEL_PROJECT_PRODUCTION_URL → localhost. Gambar OG via `opengraph-image.tsx` + `src/lib/og.tsx`.
- Performa: animasi masuk di atas lipatan (huruf nama, mask foto, bio, h1 halaman daftar) memakai keyframe CSS di `globals.css`, BUKAN motion/JS, agar LCP tidak menunggu hydration. Motion dipakai lewat `LazyMotion` + komponen `m.*` (strict). Lenis di-import dinamis.
- Next.js 16.4 dengan `cacheComponents`; `partialPrefetching` sengaja `false` (dengan `true`, slug baru dari admin tidak dapat isi/metadata di request pertama — lihat komentar di `next.config.ts`). Middleware bernama `src/proxy.ts`; bahasa dibaca lewat `next/root-params` (`locale`) di `src/i18n/request.ts`, bukan `setRequestLocale`.
- `requireAdmin()` memanggil `connection()` dulu agar halaman admin tidak di-prerender (Supabase membaca `Date.now()`).
- `/admin` di luar `[locale]` (root layout sendiri, UI bahasa Indonesia). `src/proxy.ts` mengarahkan `/admin*` ke `updateAdminSession` (refresh sesi Supabase + redirect ke login), selain itu ke next-intl.
- Data publik: semua query di `src/lib/data.ts` memakai `"use cache"` + `cacheTag(<nama tabel>)` dan `createPublicClient()` (tanpa cookie). Admin memanggil `updateTag("<tabel>")` setelah menyimpan.
- Panel admin: konten didefinisikan sekali di `src/lib/admin/entities.ts` (field, kolom, tag cache); skema Zod dibangun dari situ dan dipakai di browser + server. Route generik `/admin/[entity]`, `/new`, `/[id]`. Server action di `src/lib/admin/actions.ts` selalu `requireAdmin()` dulu. Upload langsung dari browser ke bucket `images`/`files`.
- Admin = baris di `admin_users`: `npx supabase db query --remote "insert into public.admin_users (user_id) select id from auth.users where email = '<email>'"`. `is_admin()` adalah SECURITY INVOKER, hanya untuk role authenticated.
- Pilih bahasa konten dengan `localized(locale, row.x_id, row.x_en)` dari `src/lib/content.ts` (fallback ke `_id`).
- Detail proyek dibuka sebagai pop-up lewat Intercepting + Parallel Routes: slot `src/app/[locale]/@modal` (`(.)projects/[slug]` + `layout.tsx` berisi `<dialog>`; `page.tsx`, `default.tsx`, `[...rest]` mengembalikan null untuk menutup pop-up — namanya harus `[...rest]` agar tidak bentrok dengan `[locale]/[...rest]`). URL langsung/refresh tetap halaman penuh `projects/[slug]`. Isi bersama ada di `components/project-detail.tsx`. Link kartu proyek memakai `scroll={false}`; `SmoothScroll` tidak menggulir ke atas selama pop-up terbuka (flag `setProjectModalOpen` lewat useLayoutEffect). Link "halaman penuh" harus `<a>` biasa (kalau `<Link>`, dicegat lagi).
- Ganti bahasa = full page load (root layout `[locale]`); posisi baca dipulihkan oleh `lib/locale-scroll.ts`.
- Halaman `[slug]`: `generateStaticParams` wajib mengembalikan minimal satu param (aturan Cache Components); bila kosong dipakai `"_"` yang berujung 404.
- Warna (`src/app/globals.css`): `accent` untuk dekorasi, `accent-text` untuk teks merah, `accent-solid` untuk tombol berteks putih (kontras AA di kedua tema). Kelas tombol lewat `buttonClass()`.
- Database: migrasi di `supabase/migrations/`, data awal di `supabase/seed.sql` (idempoten). Tipe di `src/lib/supabase/database.types.ts`. Supabase CLI v3 default ke lokal: script `db:push`/`db:types` memakai `--remote`.
- Hak tulis = `public.is_admin()` (user terdaftar di `admin_users`), bukan sekadar role authenticated, karena signup Supabase bisa terbuka.
- `messages`: pengunjung tidak bisa INSERT langsung; form kontak memanggil RPC `submit_message` (rate limit 3/10 menit per hash IP, 30/jam global) lewat server action `src/lib/actions/contact.ts`.
- Kolom `_en` boleh null. Grup skill: frontend/backend/database/other. Ikon layanan: `code`/`database`/`clipboard` (lihat `components/home/services.tsx`).
- Blog sudah dihapus dari situs dan admin (tabel `posts` masih ada di database, tidak dipakai). Organisasi (tabel `organizations`) tampil di dalam `#education` pada Home; header/footer menaut ke `/#about` dan `/#education`.
- Skill `/unslop` belum terpasang di mesin ini; audit desain dilakukan manual.
- Animasi di `src/components/motion/`: library `motion` (= Framer Motion, import dari `motion/react`), GSAP hanya di-import dinamis di `HeroParallax`, Lenis di `SmoothScroll` (instance via `getLenis()`). `MotionConfig reducedMotion="user"` di layout. Cek reduced motion/perangkat sentuh pakai `usePrefersReducedMotion`/`usePointerEffects` dari `motion/hooks.ts` (aman untuk hydration), bukan `useReducedMotion`. Durasi transisi UI 0,3–0,8 detik.
