/**
 * Team, stated the way the company actually operates.
 *
 * One named human, because one is what the repo can substantiate:
 * Fikri Izzuddin, named as founder in data/ecosystem-saas.ts (PR 1),
 * as "Lead Instructor & Founder BerkahKarya" in data/belajarai.ts, and
 * as the sole team entry in data/investor-data.ts ("1 orang + AI agents
 * + network spesialis"). His credentials below come from those files
 * and nowhere else.
 *
 * The old roster put AI characters with anime portraits next to a CEO
 * called "Coder & Builder", plus two names (Veris, Sony) that nothing
 * else in the repo corroborates as employees. AI systems are systems
 * here, with the human gate named for each one. If Veris and Sony are
 * real people on staff, they belong back on this page with real titles
 * — that's a decision for Paijo, flagged in the PR, not something to
 * guess at in a layout.
 */
export const teamData = {
  id: {
    meta: {
      title: 'Tim & Sistem — BerkahKarya',
      description:
        'BerkahKarya didirikan Fikri Izzuddin, software engineer 10+ tahun dan kontributor Next.js, Vue.js, Prisma, trpc. Sistem AI menjalankan eksekusi 24/7, manusia memegang keputusan yang berisiko.',
    },
    hero: {
      eyebrow: 'Tim & sistem',
      title: 'Satu founder, sistem yang bekerja semalaman.',
      description:
        'Kami tidak akan berpura-pura punya kantor penuh orang. BerkahKarya sengaja ramping: satu founder memegang arah, etika, dan keputusan yang tidak boleh salah, sementara sistem AI menjalankan eksekusi repetitif 24/7. Halaman ini memisahkan keduanya dengan jelas, supaya Anda tahu persis siapa — dan apa — yang akan mengerjakan pekerjaan Anda.',
    },
    founder: {
      eyebrow: 'Founder',
      name: 'Fikri Izzuddin',
      role: 'Founder & Lead Instructor',
      monogram: 'FI',
      monogramCaption: 'Jombang, Jawa Timur · Remote-first',
      paragraphs: [
        'Software engineer dengan 10+ tahun pengalaman production, dan kontributor aktif Next.js, Vue.js, Prisma, dan trpc — framework yang sama yang menopang produk-produk BerkahKarya. Dia membangun perusahaan ini tanpa dana VC, yang berarti setiap produk harus menghasilkan nilai nyata atau berhenti.',
        'Di Academy dia mengajar sebagai Lead Instructor, karena kurikulumnya diambil dari sistem yang memang dia operasikan setiap hari, bukan dari teori. Untuk pekerjaan klien, dialah manusia di balik approval gate: publikasi, perubahan anggaran, dan aksi keluar lainnya tidak jalan sebelum dia atau operator yang dia tunjuk menyetujuinya.',
      ],
      credentials: [
        { label: 'Pengalaman', value: '10+ tahun software production' },
        { label: 'Open source', value: 'Kontributor aktif Next.js, Vue.js, Prisma, dan trpc' },
        { label: 'Academy', value: 'Lead Instructor — kurikulum dari sistem yang dia operasikan sendiri' },
        { label: 'Pendanaan', value: 'Bootstrapped, tanpa dana VC' },
      ],
    },
    systems: {
      eyebrow: 'Sistem AI',
      title: 'Yang menjalankan eksekusi, dan di mana mereka berhenti',
      lead: 'Ini sistem, bukan karyawan dengan foto. Masing-masing bekerja terus, dan masing-masing punya titik di mana dia wajib berhenti dan menunggu manusia. Titik itulah yang membuat otomasinya bisa diaudit.',
      gateLabel: 'Approval manusia',
      items: [
        {
          name: 'Infrastruktur bersama',
          desc: 'Router, API gateway, dan otomasi yang sama menopang semua produk, jadi perbaikan di satu tempat mengangkat semuanya dan produk baru tidak mulai dari nol.',
          gate: 'Perubahan routing dan kredensial provider dilakukan manusia.',
        },
        {
          name: 'Operasi produk & monitoring',
          desc: 'Memantau produk yang live sepanjang waktu dan mencatat statusnya apa adanya, termasuk yang sedang disiapkan kembali dan belum dibuka untuk demo.',
          gate: 'Eskalasi insiden selalu sampai ke manusia, bukan berhenti di dashboard.',
        },
        {
          name: 'Konten & media sosial',
          desc: 'Menyiapkan, menjadwalkan, dan mempublikasikan konten multi-platform dari satu alur kerja.',
          gate: 'Tidak ada yang tayang sebelum manusia menyetujuinya. Syarat ini tidak bisa ditawar.',
        },
        {
          name: 'Monitoring iklan',
          desc: 'Mengawasi kampanye Meta Ads secara terus-menerus dan menyiapkan rekomendasi perubahan, supaya tim marketing berhenti mengecek dashboard.',
          gate: 'Approval guard sebelum perubahan anggaran dieksekusi.',
        },
        {
          name: 'Infrastruktur pembayaran',
          desc: 'Satu sistem pembayaran yang sudah terhubung ke 13 gateway populer untuk Indonesia dan e-commerce global.',
          gate: 'Rekonsiliasi dan pengecualian ditinjau manusia, bukan diselesaikan diam-diam.',
        },
        {
          name: 'Riset & laporan',
          desc: 'Riset pasar, analisis kompetitor, dan laporan rutin dengan sumber yang bisa ditelusuri kembali.',
          gate: 'Kesimpulan yang dipakai mengambil keputusan dibaca manusia dulu.',
        },
      ],
    },
    network: {
      eyebrow: 'Di luar itu',
      title: 'Jaringan spesialis, bukan headcount',
      body: 'Ketika sebuah pekerjaan butuh keahlian yang tidak kami pegang sendiri, kami bekerja dengan jaringan spesialis dan mengatakannya di depan. Kami lebih memilih struktur yang jujur daripada daftar karyawan yang terlihat meyakinkan tapi tidak bisa Anda verifikasi.',
      cta: { text: 'Bicara dengan kami →', href: '/contact' },
      secondary: { text: 'Lihat halaman transparansi', href: '/transparency' },
    },
  },
  en: {
    meta: {
      title: 'Team & Systems — BerkahKarya',
      description:
        'BerkahKarya was founded by Fikri Izzuddin, a software engineer with 10+ years in production and a contributor to Next.js, Vue.js, Prisma, and trpc. AI systems run execution 24/7; a human holds the risky decisions.',
    },
    hero: {
      eyebrow: 'Team & systems',
      title: 'One founder, systems that work through the night.',
      description:
        'We are not going to pretend we have an office full of people. BerkahKarya is deliberately lean: one founder holds direction, ethics, and the decisions that must not go wrong, while AI systems run repetitive execution 24/7. This page keeps the two clearly apart, so you know exactly who — and what — would do your work.',
    },
    founder: {
      eyebrow: 'Founder',
      name: 'Fikri Izzuddin',
      role: 'Founder & Lead Instructor',
      monogram: 'FI',
      monogramCaption: 'Jombang, East Java · Remote-first',
      paragraphs: [
        'A software engineer with 10+ years in production, and an active contributor to Next.js, Vue.js, Prisma, and trpc — the same frameworks that carry BerkahKarya products. He built the company without VC funding, which means every product has to create real value or stop.',
        'He teaches at the Academy as Lead Instructor, because the curriculum comes from systems he operates every day rather than from theory. For client work he is the human behind the approval gate: publishing, budget changes, and other outward actions do not run until he, or an operator he designates, approves them.',
      ],
      credentials: [
        { label: 'Experience', value: '10+ years of software in production' },
        { label: 'Open source', value: 'Active contributor to Next.js, Vue.js, Prisma, and trpc' },
        { label: 'Academy', value: 'Lead Instructor — curriculum drawn from systems he operates himself' },
        { label: 'Funding', value: 'Bootstrapped, no VC money' },
      ],
    },
    systems: {
      eyebrow: 'AI systems',
      title: 'What runs the execution, and where it stops',
      lead: 'These are systems, not employees with portraits. Each one works continuously, and each one has a point where it must stop and wait for a human. That point is what makes the automation auditable.',
      gateLabel: 'Human approval',
      items: [
        {
          name: 'Shared infrastructure',
          desc: 'The same router, API gateway, and automation carry every product, so a fix in one place lifts all of them and a new product never starts from zero.',
          gate: 'Routing changes and provider credentials are done by a human.',
        },
        {
          name: 'Product operations & monitoring',
          desc: 'Watches the live products around the clock and records their status plainly, including the ones being brought back online and not open for demo.',
          gate: 'Incident escalation always reaches a human instead of stopping at a dashboard.',
        },
        {
          name: 'Content & social media',
          desc: 'Prepares, schedules, and publishes multi-platform content from one workflow.',
          gate: 'Nothing goes out before a human approves it. That rule is not negotiable.',
        },
        {
          name: 'Ads monitoring',
          desc: 'Watches Meta Ads campaigns continuously and prepares recommended changes, so a marketing team can stop checking dashboards.',
          gate: 'An approval guard runs before any budget change executes.',
        },
        {
          name: 'Payment infrastructure',
          desc: 'One payment system already connected to 13 popular gateways for Indonesia and global commerce.',
          gate: 'Reconciliation and exceptions get human review rather than being resolved quietly.',
        },
        {
          name: 'Research & reporting',
          desc: 'Market research, competitor analysis, and recurring reports with sources you can trace back.',
          gate: 'A human reads the conclusions before anyone decides on them.',
        },
      ],
    },
    network: {
      eyebrow: 'Beyond that',
      title: 'A specialist network, not headcount',
      body: 'When a job needs expertise we do not hold ourselves, we work with a network of specialists and say so up front. We would rather show you an honest structure than a staff list that looks convincing and cannot be verified.',
      cta: { text: 'Talk to us →', href: '/contact' },
      secondary: { text: 'See the transparency page', href: '/transparency' },
    },
  },
} as const;
