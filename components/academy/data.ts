import type { Course } from './types';

export const COURSES: Course[] = [
  {
    id: 'ai-produktivitas',
    emoji: '\u{1F916}', // 🤖
    title: 'AI Produktivitas',
    tagline: 'Kerja 10x Lebih Cepat dengan AI',
    description: 'Kelas ini dirancang untuk membantu kamu mengoptimalkan pekerjaan sehari-hari dengan bantuan AI. Mulai dari menulis email, membuat konten, menganalisis data, hingga menyusun presentasi — semuanya bisa diselesaikan dalam hitungan menit. Cocok untuk profesional, content creator, dan siapa pun yang ingin bekerja lebih efisien.',
    topics: [
      'Prompt engineering dasar hingga mahir',
      'Membuat konten tulisan, gambar, dan video dengan AI',
      'Automasi tugas repetitive dengan AI',
      'Analisis data cepat pakai AI',
      'Integrasi AI ke workflow harian (Google Workspace, Notion, dll)',
      'Studi kasus: 10 skenario kerja nyata',
    ],
    audience: ['Karyawan', 'Freelancer', 'Content Creator', 'Owner Bisnis'],
    outcomes: [
      'Mampu membuat konten 10x lebih cepat pakai AI',
      'Bisa mengotomatiskan tugas-tugas repetitive',
      'Memiliki sistem prompt library siap pakai',
    ],
    price: 'Rp 500.000',
    waText: 'Halo, saya tertarik dengan kelas AI Produktivitas. Mohon info pendaftarannya.',
  },
  {
    id: 'meta-ads',
    emoji: '\u{1F4E3}', // 📣
    title: 'Meta Ads',
    tagline: 'Jago Iklan Facebook & Instagram dalam 4 Pekan',
    description: 'Kelas ini membekali kamu dengan kemampuan merancang, menjalankan, dan mengoptimalkan iklan Meta (Facebook & Instagram) dari nol hingga mahir. Mulai dari riset audiens, pembuatan creative brief, sampai analisis performa iklan. Cocok untuk pemilik bisnis, marketer, dan siapa pun yang ingin memaksimalkan budget iklan.',
    topics: [
      'Pengenalan Meta Ads Manager & Business Suite',
      'Riset audiens dan pembuatan buyer persona',
      'Strategi creative: gambar, video, dan copy yang konversi',
      'Setup pixel dan konversi (CAPI)',
      'A/B testing dan optimasi campaign',
      'Analisis metrics: ROAS, CPA, CTR, dan lainnya',
      'Retargeting dan lookalike audience',
    ],
    audience: ['Owner Bisnis', 'Marketer', 'Agency', 'Freelancer'],
    outcomes: [
      'Mampu membuat dan mengelola campaign Meta Ads secara mandiri',
      'Bisa membaca dan mengoptimalkan data iklan',
      'Punya strategi iklan yang terbukti (bukan coba-coba)',
    ],
    price: 'Rp 500.000',
    waText: 'Halo, saya tertarik dengan kelas Meta Ads. Mohon info pendaftarannya.',
  },
  {
    id: 'affiliate-marketing',
    emoji: '\u{1F4B0}', // 💰
    title: 'Affiliate Marketing',
    tagline: 'Hasilkan Komisi Tanpa Modal Besar',
    description: 'Kelas ini mengajarkan strategi affiliate marketing yang sudah teruji untuk menghasilkan komisi secara konsisten. Dari memilih produk, membuat konten promosi, sampai mengoptimalkan konversi. Cocok untuk pemula yang ingin memulai bisnis online tanpa stok barang.',
    topics: [
      'Fundamental affiliate marketing dan cara kerjanya',
      'Cara memilih produk dan program affiliate yang menguntungkan',
      'Membangun platform promosi (blog, sosial media, YouTube)',
      'Teknik copywriting untuk konversi affiliate',
      'SEO untuk konten affiliate',
      'Email marketing untuk affiliate',
      'Analisis performa dan scaling income',
    ],
    audience: ['Pemula', 'Content Creator', 'Ibu Rumah Tangga', 'Mahasiswa'],
    outcomes: [
      'Memiliki sistem affiliate marketing yang bisa menghasilkan pasif income',
      'Bisa memilih produk affiliate dengan potensi komisi tinggi',
      'Punya strategi promosi yang terbukti efektif',
    ],
    price: 'Rp 500.000',
    waText: 'Halo, saya tertarik dengan kelas Affiliate Marketing. Mohon info pendaftarannya.',
  },
  {
    id: 'ai-coding',
    emoji: '\u{1F4BB}', // 💻
    title: 'AI Coding',
    tagline: 'Bikin Aplikasi Tanpa Harus Hafal Kode',
    description: 'Kelas ini mengajarkan cara membuat aplikasi web dan mobile dengan bantuan AI coding assistant. Kamu tidak perlu hafal sintaks atau menjadi programmer senior — cukup pahami logika dasarnya, AI akan membantu menulis kodenya. Cocok untuk pemula yang ingin belajar coding dengan cara modern.',
    topics: [
      'Dasar logika pemrograman tanpa harus coding manual',
      'Menggunakan AI coding assistant (Cursor, Copilot, Claude)',
      'Membuat landing page dan website sederhana',
      'Membangun aplikasi web dengan data dinamis',
      'Integrasi API dan database',
      'Deploy dan publikasi aplikasi ke internet',
      'Studi kasus: 3 proyek nyata dari awal sampai deploy',
    ],
    audience: ['Pemula', 'Owner Bisnis', 'Product Manager', 'Designer'],
    outcomes: [
      'Mampu membuat dan deploy aplikasi web sendiri',
      'Bisa menggunakan AI coding assistant secara efektif',
      'Punya portofolio 3 proyek nyata',
    ],
    price: 'Rp 500.000',
    waText: 'Halo, saya tertarik dengan kelas AI Coding. Mohon info pendaftarannya.',
  },
];

export const VALUE_PROPS = [
  {
    emoji: '\u{1F4B5}', // 💵
    title: 'Harga Terjangkau',
    desc: 'Hanya Rp 500.000 per kelas. Investasi sekali, skill bertahan seumur hidup.',
  },
  {
    emoji: '\u{1F558}', // 🕘
    title: 'Jadwal Weekend',
    desc: '4x pertemuan tiap Hari Minggu. Nggak ganggu kerja atau kuliah.',
  },
  {
    emoji: '\u{1F30D}', // 🌍
    title: 'Online + Offline',
    desc: 'Bisa ikut dari mana aja via Zoom, atau tatap muka langsung.',
  },
  {
    emoji: '\u{1F528}', // 🔨
    title: 'Praktik Langsung',
    desc: 'Wajib PR dan final project. Bukan teori doang — beneran praktik.',
  },
  {
    emoji: '\u{1F468}\u200D\u{1F3EB}', // 👨‍🏫
    title: 'Pendampingan',
    desc: '1 bulan support setelah kelas selesai. Konsultasi bebas tanya kapan aja.',
  },
  {
    emoji: '\u{1F4AC}', // 💬
    title: 'Komunitas Eksklusif',
    desc: 'Akses grup Telegram khusus. Saling sharing sesama peserta + mentor.',
  },
];

export const WA_PHONE = '6285280000449';

/* ── English ─────────────────────────────────────────────────────────
   /en/academy used to render the Indonesian page unchanged, because
   the page received a locale and never used it. These are translations
   of the courses above, not a different catalog: same ids, same price,
   same checkout. Emoji stays in the data for the LP components that
   still read it, but the marketing page doesn't render it. */
import type { Locale } from './types';

export const COURSES_EN: Course[] = [
  {
    id: 'ai-produktivitas',
    emoji: '',
    title: 'AI Productivity',
    tagline: 'Get everyday work done far faster with AI',
    description:
      'This class is about using AI on the work you already do. Writing email, making content, analysing data, building a presentation — most of it can be finished in minutes once you know how to ask. It suits professionals, content creators, and anyone who wants to work more efficiently.',
    topics: [
      'Prompt engineering, from basics to advanced',
      'Making written, image, and video content with AI',
      'Automating repetitive tasks',
      'Fast data analysis with AI',
      'Wiring AI into a daily workflow (Google Workspace, Notion, and more)',
      'Case studies: 10 real work scenarios',
    ],
    audience: ['Employees', 'Freelancers', 'Content creators', 'Business owners'],
    outcomes: [
      'Produce content far faster with AI',
      'Automate the repetitive tasks in your week',
      'Leave with a prompt library you can reuse',
    ],
    price: 'Rp 500,000',
    waText: 'Hello, I am interested in the AI Productivity class. Could you send me the registration details?',
  },
  {
    id: 'meta-ads',
    emoji: '',
    title: 'Meta Ads',
    tagline: 'Facebook and Instagram ads in four weeks',
    description:
      'You will learn to plan, run, and optimise Meta ads from zero: audience research, creative briefs, and reading performance properly. It suits business owners, marketers, and anyone who wants more from an ad budget.',
    topics: [
      'Meta Ads Manager and Business Suite',
      'Audience research and buyer personas',
      'Creative strategy: images, video, and copy that convert',
      'Pixel and conversion setup (CAPI)',
      'A/B testing and campaign optimisation',
      'Reading the metrics: ROAS, CPA, CTR, and the rest',
      'Retargeting and lookalike audiences',
    ],
    audience: ['Business owners', 'Marketers', 'Agencies', 'Freelancers'],
    outcomes: [
      'Build and run Meta Ads campaigns on your own',
      'Read ad data and act on it',
      'Work from a tested strategy instead of guessing',
    ],
    price: 'Rp 500,000',
    waText: 'Hello, I am interested in the Meta Ads class. Could you send me the registration details?',
  },
  {
    id: 'affiliate-marketing',
    emoji: '',
    title: 'Affiliate Marketing',
    tagline: 'Earn commission without large capital',
    description:
      'A tested approach to affiliate marketing, from choosing products to making promotional content and improving conversion. It suits beginners who want to start an online business without holding stock.',
    topics: [
      'How affiliate marketing actually works',
      'Choosing products and programs worth promoting',
      'Building a platform: blog, social media, YouTube',
      'Copywriting that converts for affiliate offers',
      'SEO for affiliate content',
      'Email marketing for affiliates',
      'Performance analysis and scaling income',
    ],
    audience: ['Beginners', 'Content creators', 'Homemakers', 'Students'],
    outcomes: [
      'An affiliate system that can produce ongoing income',
      'The judgement to pick products with real commission potential',
      'A promotion strategy that has been tested',
    ],
    price: 'Rp 500,000',
    waText: 'Hello, I am interested in the Affiliate Marketing class. Could you send me the registration details?',
  },
  {
    id: 'ai-coding',
    emoji: '',
    title: 'AI Coding',
    tagline: 'Build applications without memorising code',
    description:
      'You will build web and mobile applications with AI coding assistants. You do not need to memorise syntax or be a senior programmer — you need the underlying logic, and the AI helps write the code. It suits beginners who want to learn to code the modern way.',
    topics: [
      'Programming logic without manual coding first',
      'Using AI coding assistants (Cursor, Copilot, Claude)',
      'Landing pages and simple websites',
      'Web applications with dynamic data',
      'APIs and databases',
      'Deploying an application to the internet',
      'Case studies: 3 real projects, start to deploy',
    ],
    audience: ['Beginners', 'Business owners', 'Product managers', 'Designers'],
    outcomes: [
      'Build and deploy a web application yourself',
      'Use AI coding assistants effectively',
      'A portfolio of 3 real projects',
    ],
    price: 'Rp 500,000',
    waText: 'Hello, I am interested in the AI Coding class. Could you send me the registration details?',
  },
];

export const VALUE_PROPS_EN = [
  { emoji: '', title: 'One clear price', desc: 'Rp500,000 per class. You pay once, and the skill stays with you.' },
  { emoji: '', title: 'Weekend schedule', desc: 'Four sessions on Sundays, so class does not collide with work or study.' },
  { emoji: '', title: 'Online or in person', desc: 'Join from anywhere over Zoom, or come and learn face to face.' },
  { emoji: '', title: 'You actually build', desc: 'Homework and a final project are required. This is not theory on its own.' },
  { emoji: '', title: 'Support afterwards', desc: 'One month of support after class ends, and you can ask as much as you need.' },
  { emoji: '', title: 'A private community', desc: 'A Telegram group for participants, where people share progress with the mentor.' },
];

export const coursesFor = (locale: Locale) => (locale === 'en' ? COURSES_EN : COURSES);
export const valuePropsFor = (locale: Locale) => (locale === 'en' ? VALUE_PROPS_EN : VALUE_PROPS);
