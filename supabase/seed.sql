-- =============================================================================
-- Data awal dari CONTENT.md.
-- Testimoni dan blog adalah CONTOH (lorem ipsum), ditandai "[Contoh]" supaya
-- mudah dicari dan diganti lewat panel admin.
-- Gambar, foto hero, dan CV sengaja kosong; diunggah pemilik lewat admin.
-- Aman dijalankan ulang: tiap blok hanya mengisi bila datanya belum ada.
-- =============================================================================

-- -----------------------------------------------------------------------------
-- Profil
-- -----------------------------------------------------------------------------
insert into public.profile (
  name, role_titles_id, role_titles_en, bio_id, bio_en, about_id, about_en,
  location_id, location_en, email, linkedin_url
) values (
  'Syahril Aprialsyah',
  array['Web Developer', 'Pengembang Sistem Informasi', 'Laravel Developer'],
  array['Web Developer', 'Information Systems Developer', 'Laravel Developer'],
  'Web developer dari Padang yang membangun sistem informasi untuk membantu organisasi bekerja lebih rapi dan efisien.',
  'Web developer from Padang building information systems that help organizations work more efficiently.',
  'Mahasiswa Sistem Informasi di UIN Imam Bonjol Padang dengan pengalaman membangun aplikasi web untuk lembaga kursus, pondok pesantren, dan instansi pemerintah: dari sistem ERP, sistem absensi, hingga sistem pendaftaran magang. Terbiasa bekerja langsung dengan klien untuk menggali kebutuhan, menganalisis sistem, lalu menerjemahkannya menjadi fitur yang sesuai alur kerja mereka.',
  'Information Systems student at UIN Imam Bonjol Padang with hands-on experience building web applications for a language center, an Islamic boarding school, and a government agency, from an ERP system and attendance systems to an internship registration platform. Used to working directly with clients to gather requirements, analyze systems, and turn them into features that fit their workflows.',
  'Padang, Sumatera Barat, Indonesia',
  'Padang, West Sumatra, Indonesia',
  'm.syahril10april@gmail.com',
  'https://www.linkedin.com/in/syahril-aprialsyah'
)
on conflict (singleton) do nothing;

-- -----------------------------------------------------------------------------
-- Kategori proyek
-- -----------------------------------------------------------------------------
insert into public.categories (name_id, name_en, slug, sort_order) values
  ('Web App', 'Web App', 'web-app', 1),
  ('Website', 'Website', 'website', 2)
on conflict (slug) do nothing;

-- -----------------------------------------------------------------------------
-- Proyek (semua published; 1–3 featured)
-- -----------------------------------------------------------------------------
insert into public.projects (
  title_id, title_en, slug, summary_id, summary_en, problem_id, problem_en,
  solution_id, solution_en, role_id, role_en, tech_stack, category_id,
  featured, sort_order, published
)
select
  v.title_id, v.title_en, v.slug, v.summary_id, v.summary_en, v.problem_id,
  v.problem_en, v.solution_id, v.solution_en, v.role_id, v.role_en,
  v.tech_stack, c.id, v.featured, v.sort_order, true
from (values
  (
    'Sistem ERP Time Language Center',
    'Time Language Center ERP System',
    'erp-time-language-center',
    'Sistem ERP berbasis web yang menyatukan absensi, keuangan, dan manajemen data lembaga kursus bahasa dalam satu platform.',
    'A web-based ERP that unifies attendance, finance, and data management for a language center in one platform.',
    'Proses operasional lembaga (absensi tutor dan siswa, keuangan, data lembaga) tersebar dan sulit dipantau.',
    'The center''s operations (tutor and student attendance, finance, institutional data) were scattered and hard to monitor.',
    'Platform terpusat dengan modul absensi, modul keuangan, dan fitur manajemen data, dikembangkan bersama klien lewat rapat online.',
    'A centralized platform with attendance, finance, and data management modules, built together with the client through online meetings.',
    'Web Developer', 'Web Developer',
    array[]::text[],
    'web-app', true, 1
  ),
  (
    'Sistem Absensi Pondok Pesantren YATI Kamang Mudik',
    'Pondok Pesantren YATI Kamang Mudik Attendance System',
    'absensi-pondok-pesantren-yati',
    'Sistem absensi berbasis web untuk mencatat dan mengelola kehadiran di pondok pesantren.',
    'A web-based attendance system for recording and managing attendance at an Islamic boarding school.',
    null, null,
    'Aplikasi absensi berbasis web dengan pengelolaan rekap kehadiran, dirancang bersama pihak pesantren.',
    'A web attendance app with attendance record management, designed together with the school.',
    'Web Developer', 'Web Developer',
    array['JavaScript'],
    'web-app', true, 2
  ),
  (
    'Website Pondok Pesantren YATI Kamang Mudik',
    'Pondok Pesantren YATI Kamang Mudik Website',
    'website-pondok-pesantren-yati',
    'Website resmi pondok pesantren untuk mendukung digitalisasi layanan pendidikan.',
    'The boarding school''s official website, supporting the digitalization of its educational services.',
    null, null,
    null, null,
    'Web Developer (kontributor)', 'Web Developer (contributor)',
    array['JavaScript'],
    'website', true, 3
  ),
  (
    'Sistem Pendaftaran Magang Kominfo',
    'Kominfo Internship Registration System',
    'pendaftaran-magang-kominfo',
    'Sistem pendaftaran magang berbasis web untuk mempermudah proses pendaftaran dan pengelolaan data peserta.',
    'A web-based internship registration system that streamlines applications and intern data management.',
    'Proses pendaftaran dan pengelolaan data peserta magang belum efisien.',
    'The internship application process and intern data management were inefficient.',
    'Aplikasi pendaftaran dengan panel admin Filament untuk mengelola data pendaftar.',
    'A registration app with a Filament admin panel to manage applicant data.',
    'Web Developer Intern', 'Web Developer Intern',
    array['Laravel', 'Filament', 'MySQL'],
    'web-app', false, 4
  )
) as v (
  title_id, title_en, slug, summary_id, summary_en, problem_id, problem_en,
  solution_id, solution_en, role_id, role_en, tech_stack, category_slug,
  featured, sort_order
)
join public.categories c on c.slug = v.category_slug
on conflict (slug) do nothing;

-- -----------------------------------------------------------------------------
-- Layanan
-- -----------------------------------------------------------------------------
insert into public.services (title_id, title_en, icon, description_id, description_en, sort_order)
select * from (values
  ('Pengembangan Aplikasi Web', 'Web App Development', 'code',
   'Membangun aplikasi web dari nol sampai siap dipakai, sesuai kebutuhan organisasi.',
   'Building web applications from scratch to launch, tailored to your organization.', 1),
  ('Sistem Informasi & ERP', 'Information Systems & ERP', 'database',
   'Sistem absensi, keuangan, pendaftaran, dan manajemen data dalam satu platform terpusat.',
   'Attendance, finance, registration, and data management systems in one centralized platform.', 2),
  ('Analisis Kebutuhan Sistem', 'Requirements Analysis', 'clipboard',
   'Menggali kebutuhan bersama klien dan menerjemahkannya menjadi fitur yang sesuai alur kerja.',
   'Gathering requirements with clients and turning them into features that fit their workflow.', 3)
) as v
where not exists (select 1 from public.services);

-- -----------------------------------------------------------------------------
-- Skill & Tech Stack
-- -----------------------------------------------------------------------------
insert into public.skills (name_id, name_en, group_name, sort_order)
select * from (values
  ('React', 'React', 'frontend', 1),
  ('Next.js', 'Next.js', 'frontend', 2),
  ('Vite', 'Vite', 'frontend', 3),
  ('TypeScript', 'TypeScript', 'frontend', 4),
  ('JavaScript', 'JavaScript', 'frontend', 5),
  ('Tailwind CSS', 'Tailwind CSS', 'frontend', 6),
  ('HTML', 'HTML', 'frontend', 7),
  ('CSS', 'CSS', 'frontend', 8),
  ('Web Design', 'Web Design', 'frontend', 9),
  ('Laravel', 'Laravel', 'backend', 10),
  ('Filament', 'Filament', 'backend', 11),
  ('PHP', 'PHP', 'backend', 12),
  ('Node.js', 'Node.js', 'backend', 13),
  ('Java', 'Java', 'backend', 14),
  ('REST API', 'REST API', 'backend', 15),
  ('PostgreSQL', 'PostgreSQL', 'database', 16),
  ('MySQL', 'MySQL', 'database', 17),
  ('Supabase', 'Supabase', 'database', 18),
  ('Git', 'Git', 'other', 19),
  ('GitHub', 'GitHub', 'other', 20),
  ('Figma', 'Figma', 'other', 21),
  ('Analisis Data', 'Data Analysis', 'other', 22),
  ('Analisis Kebutuhan Sistem', 'Requirements Analysis', 'other', 23),
  ('Kolaborasi dengan Klien', 'Client Collaboration', 'other', 24)
) as v
where not exists (select 1 from public.skills);

-- -----------------------------------------------------------------------------
-- Pengalaman (tanggal = awal bulan; tampilan hanya bulan dan tahun)
-- -----------------------------------------------------------------------------
insert into public.experiences (
  company, position_id, position_en, location_id, location_en,
  start_date, end_date, highlights_id, highlights_en, sort_order
)
select * from (values
  (
    'Time Language Center', 'Pengembang Web', 'Web Developer',
    'Padang, Sumatera Barat', 'Padang, West Sumatra',
    date '2025-09-01', date '2025-12-01',
    array[
      'Membangun sistem ERP berbasis web yang menyatukan berbagai proses operasional lembaga kursus bahasa dalam satu platform.',
      'Mengembangkan modul absensi untuk memantau kehadiran tutor dan siswa secara terstruktur.',
      'Ikut mengembangkan modul keuangan untuk mencatat dan memantau transaksi organisasi.',
      'Membuat fitur manajemen untuk merapikan data lembaga dan kegiatan operasional harian.',
      'Berkoordinasi dengan klien lewat rapat online untuk menggali kebutuhan bisnis, menganalisis sistem, dan menyesuaikan fitur dengan alur kerja yang ada.'
    ],
    array[
      'Built a web-based ERP system that brings a language center''s operational processes into one centralized platform.',
      'Developed attendance modules for structured tracking of tutor and student attendance.',
      'Contributed to financial modules for recording and monitoring the organization''s transactions.',
      'Built management features to organize institutional data and day-to-day operations.',
      'Worked with the client through online meetings to gather business requirements, analyze system needs, and align features with existing workflows.'
    ],
    1
  ),
  (
    'Pondok Pesantren YATI Kamang Mudik', 'Pengembang Web', 'Web Developer',
    'Kabupaten Agam, Sumatera Barat', 'Agam Regency, West Sumatra',
    date '2025-07-01', date '2025-08-01',
    array[
      'Membangun sistem absensi berbasis web untuk pencatatan dan pengelolaan kehadiran di pondok pesantren.',
      'Berkomunikasi dengan klien untuk mengidentifikasi kebutuhan sistem dan menentukan fitur yang tepat.',
      'Ikut dalam rapat proyek untuk menetapkan kebutuhan, merencanakan fungsi, dan mengoordinasikan pengembangan.',
      'Ikut mengembangkan website Pondok Pesantren YATI Kamang Mudik untuk mendukung digitalisasi layanan pendidikan.'
    ],
    array[
      'Built a web-based attendance system for tracking and managing attendance records at an Islamic boarding school.',
      'Worked with the client to identify system requirements, gather user needs, and define the right features.',
      'Took part in project meetings to set requirements, plan functionality, and coordinate development.',
      'Contributed to the Pondok Pesantren YATI Kamang Mudik website to support the digitalization of its educational services.'
    ],
    2
  ),
  (
    'Kominfo', 'Magang Web Developer', 'Web Developer Intern',
    'Kota Medan, Sumatera Utara', 'Medan, North Sumatra',
    date '2025-01-01', date '2025-03-01',
    array[
      'Membangun sistem pendaftaran magang berbasis web dengan Laravel, Filament, dan MySQL untuk mempermudah proses pendaftaran dan pengelolaan data peserta magang.',
      'Ikut rapat tim untuk membahas pengembangan program pelatihan, termasuk penambahan materi pelatihan micro-skills.',
      'Bersama tim merapikan dan menyusun ulang dokumentasi agar lebih terstruktur dan mudah dipelihara.'
    ],
    array[
      'Built a web-based internship registration system with Laravel, Filament, and MySQL to streamline applications and intern data management.',
      'Joined team meetings on improving the training program, including new micro-skills training materials.',
      'Worked with the team to reorganize documentation for better structure and maintainability.'
    ],
    3
  )
) as v
where not exists (select 1 from public.experiences);

-- -----------------------------------------------------------------------------
-- Pendidikan
-- -----------------------------------------------------------------------------
insert into public.educations (institution, program_id, program_en, start_date, end_date, sort_order)
select 'UIN Imam Bonjol Padang', 'S1 Sistem Informasi', 'Bachelor of Information Systems',
       date '2022-08-01', date '2026-11-01', 1
where not exists (select 1 from public.educations);

-- -----------------------------------------------------------------------------
-- Sertifikat (penerbit, tanggal, dan link diisi nanti lewat admin)
-- -----------------------------------------------------------------------------
insert into public.certifications (name, sort_order)
select * from (values
  ('Belajar Dasar AI', 1),
  ('Data Analyst', 2)
) as v
where not exists (select 1 from public.certifications);

-- -----------------------------------------------------------------------------
-- [Contoh] Testimoni — lorem ipsum, ganti lewat admin
-- -----------------------------------------------------------------------------
insert into public.testimonials (name, role, quote_id, quote_en, sort_order)
select * from (values
  ('[Contoh] Nama Klien Satu', 'Jabatan, Perusahaan',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
   'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.', 1),
  ('[Contoh] Nama Klien Dua', 'Jabatan, Perusahaan',
   'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.',
   'Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.', 2),
  ('[Contoh] Nama Klien Tiga', 'Jabatan, Perusahaan',
   'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.',
   'Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.', 3)
) as v
where not exists (select 1 from public.testimonials);

-- -----------------------------------------------------------------------------
-- Artikel jurnal / blog portofolio (ID & EN)
-- -----------------------------------------------------------------------------
insert into public.posts (title_id, title_en, slug, excerpt_id, excerpt_en, content_id, content_en, published, published_at)
select * from (values
  (
    'Merancang Sistem ERP Terpusat untuk Lembaga Kursus: Dari Spreadsheet ke Satu Platform',
    'Designing a Centralized ERP for a Language Center: From Spreadsheets to One Platform',
    'merancang-sistem-erp-lembaga-kursus',
    'Pelajaran praktis menyatukan absensi tutor & siswa, pencatatan keuangan, dan data operasional harian ke dalam satu aplikasi web yang mudah dipakai tim.',
    'Practical lessons from unifying tutor & student attendance, financial tracking, and daily operational data into one web platform teams can rely on.',
    E'## Masalah Awal: Data Tersebar di Banyak File\n\nBanyak lembaga pendidikan dan kursus memulai operasional dengan spreadsheet terpisah: satu berkas untuk absensi tutor, satu berkas untuk kehadiran siswa, dan catatan keuangan di tempat lain. Saat jumlah kelas bertambah, proses rekap bulanan memakan waktu dan rawan selisih data.\n\n## Memecah Sistem Menjadi Modul Inti\n\nSaat membangun sistem ERP berbasis web untuk lembaga kursus bahasa, pendekatan paling efektif adalah memecah alur kerja nyata menjadi modul yang saling terhubung:\n\n- **Modul Absensi Terstruktur:** pencatatan kehadiran tutor dan siswa per sesi kelas yang langsung terhubung ke jadwal.\n- **Modul Keuangan Terintegrasi:** pencatatan pembayaran dan transaksi operasional harian agar laporan dapat dipantau kapan saja.\n- **Manajemen Data Lembaga:** satu sumber kebenaran (*single source of truth*) untuk data siswa, pengajar, kelas, dan periode belajar.\n\n## Menjaga Alur Kerja Tetap Sederhana\n\n> Sistem ERP yang baik bukan yang fiturnya paling banyak, melainkan yang paling cepat membantu admin menyelesaikan pekerjaan harian tanpa kebingungan.\n\nMelalui koordinasi rutin dengan klien lewat rapat online, setiap form dan laporan disesuaikan dengan kebiasaan kerja tim di lapangan—sehingga adopsi aplikasi berjalan mulus sejak hari pertama.',
    E'## The Initial Problem: Scattered Operational Data\n\nMany educational institutions and language centers start out managing operations across separate spreadsheets—one file for tutor attendance, another for students, and separate records for finance. As classes scale, monthly recaps become slow and error-prone.\n\n## Breaking the System into Core Modules\n\nWhile building a web-based ERP for a language center, the most effective approach was breaking real daily workflows into tightly connected modules:\n\n- **Structured Attendance Module:** session-based tracking for both tutors and students tied directly to active classes.\n- **Integrated Finance Module:** clear recording of tuition payments and institutional transactions for real-time visibility.\n- **Centralized Data Management:** a single source of truth for students, instructors, schedules, and operational records.\n\n## Keeping Daily Workflows Simple\n\n> A great ERP is not the one packed with the most menus—it is the one that helps staff complete daily tasks faster with zero friction.\n\nBy aligning regularly with the client through online review sessions, every form and report was shaped around how the team actually works—making onboarding effortless from day one.',
    true, timestamptz '2026-11-20 09:00:00+07'
  ),
  (
    'Membangun Sistem Pendaftaran & Panel Admin yang Rapi dengan Laravel, Filament, dan MySQL',
    'Building a Clean Registration System & Admin Panel with Laravel, Filament, and MySQL',
    'panel-admin-cepat-dengan-laravel-dan-filament',
    'Cara menyusun struktur database MySQL, validasi pendaftaran, dan panel admin Filament agar pengelolaan data pendaftar cepat, aman, dan mudah dipelihara.',
    'How to structure MySQL schemas, registration validation, and a Filament admin panel so applicant management stays fast, secure, and maintainable.',
    E'## Kenapa Kombinasi Laravel + Filament Sangat Efektif?\n\nUntuk sistem informasi seperti pendaftaran magang di instansi pemerintah, kebutuhan utamanya jelas: pendaftar butuh form yang sederhana dan jelas, sedangkan admin butuh tabel filter, verifikasi berkas, serta status seleksi yang cepat dikelola.\n\nKombinasi **Laravel**, **Filament**, dan **MySQL** memungkinkan fokus langsung pada aturan bisnis tanpa membuang waktu membangun komponen CRUD dari nol.\n\n## Praktik Penting yang Selalu Diterapkan\n\n1. **Skema relasi MySQL yang bersih:** pisahkan tabel pendaftar, periode/program, dan status verifikasi dengan *foreign key* dan indeks pada kolom pencarian utama.\n2. **Validasi ketat di sisi server:** pastikan format berkas, tanggal, dan kelengkapan data tervalidasi sebelum masuk ke database.\n3. **Filter & aksi massal di Filament:** sediakan filter status (menunggu, diterima, ditolak) dan ekspor rekap agar admin tidak perlu mengecek satu per satu secara manual.\n\n```php\n// Contoh ringkas filter status di Filament Resource\nSelectFilter::make(''status'')\n    ->options([\n        ''pending'' => ''Menunggu Verifikasi'',\n        ''approved'' => ''Diterima'',\n        ''rejected'' => ''Ditolak'',\n    ]);\n```\n\n## Dokumentasi sebagai Bagian dari Kode\n\nSelain fitur, merapikan dokumentasi struktur tabel dan panduan penggunaan membuat sistem tetap mudah dikembangkan oleh tim berikutnya.',
    E'## Why Laravel + Filament Works So Well\n\nFor information systems like a government internship registration portal, the core requirements are clear: applicants need a clean, frictionless form, while administrators need fast filtering, document verification, and status tracking.\n\nPairing **Laravel**, **Filament**, and **MySQL** lets you focus directly on business rules instead of rebuilding basic CRUD tables from scratch.\n\n## Key Practices I Follow\n\n1. **Clean MySQL relational design:** separate applicants, program periods, and verification statuses with proper foreign keys and indexes on frequently queried columns.\n2. **Strict server-side validation:** validate required fields, dates, and uploaded documents consistently before persisting data.\n3. **Actionable Filament filters:** give admins quick status filters (pending, approved, rejected) and structured summaries to speed up review.\n\n```php\n// Concise status filter in a Filament Resource\nSelectFilter::make(''status'')\n    ->options([\n        ''pending'' => ''Pending Review'',\n        ''approved'' => ''Approved'',\n        ''rejected'' => ''Rejected'',\n    ]);\n```\n\n## Documentation as Part of Delivery\n\nAlongside clean code, organizing schema notes and maintenance documentation ensures future team members can pick up and extend the system smoothly.',
    true, timestamptz '2026-11-10 09:00:00+07'
  ),
  (
    'Menggali Kebutuhan Klien Sebelum Menulis Kode: Kunci Sistem Informasi yang Benar-Benar Dipakai',
    'Gathering Client Requirements Before Writing Code: The Key to Information Systems Teams Actually Use',
    'menggali-kebutuhan-klien-sebelum-menulis-kode',
    'Pengalaman bekerja langsung bersama pondok pesantren, lembaga kursus, dan instansi: bagaimana analisis kebutuhan yang tepat mencegah revisi berulang.',
    'Lessons from working directly with an Islamic boarding school, a language center, and a public agency on how thorough requirements analysis prevents rework.',
    E'## Kode yang Bagus Saja Belum Cukup\n\nSering kali sebuah aplikasi web dibangun dengan teknologi modern, namun akhirnya jarang dipakai karena alurnya tidak cocok dengan kebiasaan pengguna di lapangan. Dari pengalaman membangun sistem absensi pesantren hingga sistem ERP, tahap paling menentukan justru terjadi **sebelum baris kode pertama ditulis**.\n\n## 4 Langkah Analisis Kebutuhan yang Efektif\n\n- **Pahami alur manual yang sedang berjalan:** catat siapa mengisi data, kapan rekap dibutuhkan, dan kendala apa yang paling sering muncul.\n- **Bedakan kebutuhan inti dan fitur tambahan:** prioritaskan fitur yang langsung menyelesaikan masalah harian agar versi pertama cepat dipakai.\n- **Validasi lewat sketsa alur & rapat singkat:** tunjukkan alur layar sederhana kepada klien supaya kesalahpahaman ditemukan lebih awal.\n- **Siapkan peran pengguna dengan jelas:** tentukan hak akses admin, staf, atau pengajar sejak awal agar keamanan data terjaga.\n\n## Hasilnya untuk Proyek\n\n> Satu jam diskusi yang terarah di awal proyek dapat menghemat puluhan jam perbaikan di tahap akhir.\n\nDengan komunikasi yang terbuka dan analisis sistem yang terstruktur, solusi yang dihasilkan bukan hanya berjalan secara teknis—tetapi benar-benar membantu organisasi bekerja lebih rapi setiap hari.',
    E'## Clean Code Alone Is Not Enough\n\nToo many web applications are built with modern stacks yet end up underused because their workflows do not match how staff operate day to day. From building a boarding school attendance system to a full ERP, the most decisive phase happens **before the first line of code is written**.\n\n## 4 Practical Steps for Better Requirements Analysis\n\n- **Map the current manual workflow:** document who enters data, when recaps are needed, and where bottlenecks happen most often.\n- **Separate core needs from nice-to-haves:** prioritize features that solve immediate operational pain so the first release delivers value fast.\n- **Validate early with quick flow reviews:** walk clients through simple screen flows so misunderstandings are caught before implementation.\n- **Define roles and permissions upfront:** clarify what admins, staff, and instructors can view or edit from the start.\n\n## The Impact on Delivery\n\n> One focused discovery session at the start of a project can save dozens of hours of rework later.\n\nWith clear client communication and structured system analysis, the final web application does not just work technically—it genuinely helps the organization work cleaner every single day.',
    true, timestamptz '2026-11-01 09:00:00+07'
  )
) as v (title_id, title_en, slug, excerpt_id, excerpt_en, content_id, content_en, published, published_at)
on conflict (slug) do nothing;
