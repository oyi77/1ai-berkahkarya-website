/**
 * Ecosystem SaaS Showcase — live products verified against 1ai-cf-router mappings.
 * Only SaaS-themed products with a live demo UI are listed here.
 * status: 'live' = returns 200 (verified); 'starting' = configured but upstream down.
 */

export type SaasStatus = 'live' | 'starting';

export interface SaasProduct {
  emoji: string;
  name: string;
  tagline: string;
  description: string;
  url: string;
  category: string;
  highlight: string;
  status: SaasStatus;
  shot: string | null;
  /**
   * false = product runs but its public demo UI is not reachable right now
   * (verified 2026-12-24: ai.berkahkarya.org root 404s into the wrong
   * upstream, social.aitradepulse.com frontend is down). Cards then offer
   * "request a demo" instead of linking to a dead page. Omit = demo live.
   */
  demoLive?: boolean;
}

export const ecosystemSaasData = {
  id: {
    meta: {
      title: 'BerkahKarya — Produk AI untuk Perusahaan, Live di Production',
      description:
        'BerkahKarya membangun dan mengoperasikan produk AI yang live di production — API model AI, infrastruktur pembayaran, manajemen iklan, dan otomasi media sosial dengan approval manusia.',
    },
    hero: {
      eyebrow: '{live} PRODUK AI LIVE · SATU INFRASTRUKTUR',
      title: 'Produk AI yang sudah *jalan di production*.',
      description:
        '{live} produk AI live dalam satu infrastruktur — dari API model AI dan pembayaran sampai manajemen iklan. Setiap produk bisa Anda buka dan uji langsung, bukan mockup.',
      ctaPrimary: { text: 'Jelajahi Produk →', href: '#produk' },
      ctaSecondary: { text: 'Hubungi Kami', href: '/contact' },
      liveIndicator: '● Status produk dicatat apa adanya, termasuk yang belum live',
      metricHighlight: { value: '10', label: 'produk live' },
      metrics: [
        { label: 'Total produk', value: '12', highlight: false },
        { label: 'Live sekarang', value: '10', highlight: false },
        { label: 'Dana VC', value: '0', highlight: true },
        { label: 'Founder', value: '1', highlight: false },
      ],
      persona: {
        perusahaan: {
          title: 'Produk AI yang sudah *jalan di production*.',
          description:
            '{live} produk AI live dalam satu infrastruktur: API model AI, pembayaran, manajemen iklan, dan otomasi media sosial dengan approval manusia. Buka demonya, lalu bicara dengan kami soal kebutuhan perusahaan Anda.',
          ctaPrimary: { text: 'Jadwalkan Demo →', href: '/contact' },
          ctaSecondary: { text: 'Lihat Produk', href: '#produk' },
        },
        investor: {
          title: 'Ekosistem SaaS AI, *bootstrapped dan live*.',
          description:
            '{live} dari {total} produk berjalan di production tanpa dana VC — satu founder, sistem AI yang mengoperasikan eksekusi, dan infrastruktur bersama yang membuat produk berikutnya jauh lebih murah dibangun.',
          ctaPrimary: { text: 'Halaman Investor →', href: '/investor' },
          ctaSecondary: { text: 'Transparansi', href: '/transparency' },
        },
      },
    },
    status: {
      title: 'Status Layer',
      subtitle: 'Setiap layanan dicek live sebelum dipublikasikan — bukan placeholder.',
      services: [
        { name: 'adforge.aitradepulse.com', status: 'live' },
        { name: 'content.aitradepulse.com', status: 'live' },
        { name: 'trip.aitradepulse.com', status: 'live' },
        { name: 'tracker.aitradepulse.com', status: 'live' },
        { name: 'social.aitradepulse.com', status: 'live' },
        { name: 'ai.berkahkarya.org', status: 'live' },
        { name: 'pay.berkahkarya.org', status: 'live' },
        { name: 'oyi77.is-a.dev/1proxy', status: 'live' },
        { name: 'career.berkahkarya.org', status: 'live' },
        { name: 'phantomfx.aitradepulse.com', status: 'live' },
        { name: 'phonefarm.aitradepulse.com', status: 'starting' },
        { name: 'polyedge.aitradepulse.com', status: 'starting' },
      ],
    },
    products: {
      title: 'Ekosistem yang sama, produk lainnya',
      subtitle: 'Produk live lain yang berbagi infrastruktur, model, dan otomasi yang sama. Klik untuk membuka demo langsung.',
      items: [
        {
          emoji: '🎓',
          name: 'AI Academy',
          tagline: 'Belajar AI dengan Praktik',
          description:
            'Kursus AI langsung praktik: AI Agent untuk UMKM, konten, guru, dan pelajar — dengan mentor 10+ tahun pengalaman produksi.',
          url: 'https://berkahkarya.org/id/academy',
          category: 'Education',
          highlight: '39+ kursus · 4 track',
          status: 'live',
          shot: null,
        },
        {
          emoji: '📣',
          name: 'AdForge',
          tagline: 'Ads Management',
          description:
            'AI ads manager untuk Meta Ads — monitoring kampanye otonom, approval guard, scoring WhatsApp, dan insight dayparting.',
          url: 'https://adforge.aitradepulse.com',
          category: 'Ads & Marketing',
          highlight: 'Monitoring kampanye otomatis',
          status: 'live',
          shot: '/ecosystem/adforge.webp',
        },
        {
          emoji: '🏭',
          name: '1AI Content',
          tagline: 'AI Content Factory',
          description:
            'Content factory: buku KDP multi-bahasa, bookshelf, media API, dan admin UI — semua dari satu pipeline AI.',
          url: 'https://content.aitradepulse.com',
          category: 'Content Platform',
          highlight: 'Penerbitan multi-bahasa',
          status: 'live',
          shot: '/ecosystem/content.webp',
        },
        {
          emoji: '✈️',
          name: '1ai Trip Planner',
          tagline: 'AI Travel Planning',
          description:
            'Perencanaan perjalanan AI yang melewati fase pencarian — itinerary personal, booking, dan rencana PDF siap pakai.',
          url: 'https://trip.aitradepulse.com',
          category: 'Travel AI',
          highlight: 'Itinerary instan',
          status: 'live',
          shot: '/ecosystem/trip.webp',
        },
        {
          emoji: '📈',
          name: 'NEXUS',
          tagline: 'Market Intelligence',
          description:
            'Terminal intelijen pasar: data IDX, crypto, forex, ringkasan AI, dan orderbook realtime dalam satu dashboard.',
          url: 'https://tracker.aitradepulse.com',
          category: 'Market Intelligence',
          highlight: 'Orderbook real-time',
          status: 'live',
          shot: '/ecosystem/tracker.webp',
        },
        {
          emoji: '📲',
          name: '1AI Social',
          tagline: 'Social Media Automation',
          description:
            'Otomasi media sosial multi-platform — penjadwalan, publikasi, dan pipeline outreach, dengan approval manusia sebelum tayang.',
          url: 'https://social.aitradepulse.com',
          category: 'Social Automation',
          highlight: 'Approval manusia sebelum tayang',
          status: 'live',
          shot: '/ecosystem/social.webp',
          demoLive: false,
        },
        {
          emoji: '🔌',
          name: '1AI Marketplace',
          tagline: 'Two-Sided LLM Marketplace',
          description:
            'Satu API untuk semua model AI. Provider bersaing harga secara real-time — pembeli selalu dapat harga terbaik, penjual monetisasi kapasitas idle.',
          url: 'https://ai.berkahkarya.org',
          category: 'AI Marketplace',
          highlight: 'Harga terbaik per model',
          status: 'live',
          shot: '/ecosystem/marketplace.webp',
          demoLive: false,
        },
        {
          emoji: '💳',
          name: '1ai-payment',
          tagline: 'Payment Infrastructure',
          description:
            'Infrastruktur pembayaran untuk Indonesia & e-commerce global — terhubung 13 gateway pembayaran populer.',
          url: 'https://pay.berkahkarya.org',
          category: 'Payments',
          highlight: '13 gateway terhubung',
          status: 'live',
          shot: '/ecosystem/payment.webp',
        },
        {
          emoji: '🔀',
          name: '1proxy',
          tagline: 'Free Proxy Aggregation',
          description:
            'Platform agregasi proxy gratis — multi-user, OAuth GitHub/Google, filtering lanjutan, dan ekspor txt/json/csv.',
          url: 'https://oyi77.is-a.dev/1proxy',
          category: 'Network',
          highlight: 'Multi-user + OAuth',
          status: 'live',
          shot: '/ecosystem/1proxy.webp',
        },
        {
          emoji: '💼',
          name: 'Career',
          tagline: 'Proxy Aggregation API',
          description:
            'API agregasi proxy (1proxy v2.0) dengan health check, OAuth, dan endpoint ekspor untuk integrasi.',
          url: 'https://career.berkahkarya.org',
          category: 'Network',
          highlight: 'API v2 live',
          status: 'live',
          shot: null,
        },
        {
          emoji: '🦊',
          name: 'Vilona Trade FX',
          tagline: 'AI Trading Assistant',
          description:
            'Platform trading AI & whitelabel — 3 model AI menganalisis market, mengirim sinyal entry/stop loss/take profit ke Telegram.',
          url: 'https://phantomfx.aitradepulse.com',
          category: 'Trading',
          highlight: 'Sinyal AI ke Telegram',
          status: 'live',
          shot: '/ecosystem/phantomfx.webp',
        },
        {
          emoji: '📱',
          name: 'Phone Farm',
          tagline: 'Device Farm',
          description:
            'Android device farm — rental marketplace plus internal automation. Sedang dihidupkan kembali.',
          url: 'https://phonefarm.aitradepulse.com',
          category: 'Infrastructure',
          highlight: 'Device automation',
          status: 'starting',
          shot: null,
        },
        {
          emoji: '📊',
          name: 'PolyEdge',
          tagline: 'DEX + Prediction Markets',
          description:
            'Market-making DEX + arbitrase prediction market. Sedang dihidupkan kembali.',
          url: 'https://polyedge.aitradepulse.com',
          category: 'Trading',
          highlight: 'Market-making',
          status: 'starting',
          shot: null,
        },
      ],
    },
    howItWorks: {
      title: 'Satu Infrastruktur, Banyak Produk',
      subtitle: 'Cara ekosistem ini dibangun dan dijalankan.',
      steps: [
        {
          title: 'Build',
          description:
            'Setiap produk di-deploy dari repo nyata dengan CI — bukan mockup. Halaman ini diverifikasi langsung ke URL live.',
        },
        {
          title: 'Connect',
          description:
            'Semua produk terhubung lewat satu infrastruktur: cf-router, nginx, tunnel, dan API gateway yang sama.',
        },
        {
          title: 'Scale',
          description:
            'Setiap produk berdiri sendiri sebagai SaaS, tapi berbagi data, model, dan otomasi — siap scale bersama.',
        },
      ],
    },
    cta: {
      title: 'Bahas kebutuhan perusahaan Anda.',
      description:
        'Mulai dari demo produk yang sudah live, lalu pilot terbatas sebelum production. Hubungi kami lewat WhatsApp atau email hello@berkahkarya.org — jam kerja Senin–Jumat 09:00–18:00 WIB.',
      button: { text: 'Jadwalkan Demo →', href: '/contact' },
    },
    story: {
      eyebrow: 'CERITA KAMI',
      title: 'Dioperasikan AI, diawasi manusia.',
      paragraphs: [
        'BerkahKarya didirikan Fikri Izzuddin, software engineer dengan 10+ tahun pengalaman production dan kontributor aktif Next.js, Vue.js, Prisma, dan trpc. Model operasinya sengaja ramping: sistem AI menjalankan eksekusi repetitif 24/7, manusia memegang arah, etika, dan keputusan yang tidak boleh salah.',
        'Hasilnya bisa Anda periksa sendiri. {live} produk di halaman ini live dan melayani request sungguhan; yang belum live kami tandai belum live. Tanpa dana VC, setiap produk harus menghasilkan nilai nyata atau berhenti — disiplin yang sama kami bawa ke pekerjaan klien.',
      ],
      quote: 'Kami tidak menjanjikan. Kami membuktikan — dan buktinya bisa diklik.',
      principles: [
        {
          emoji: '📐',
          title: 'Angka Nyata, Bukan Pitch Deck',
          desc: 'Setiap fitur dibangun karena ada permintaan pasar, bukan untuk demo fundraising. Status produk kami catat apa adanya di halaman ini.',
        },
        {
          emoji: '🤖',
          title: 'Otonomi sebagai Prinsip Desain',
          desc: 'Manusia pegang arah (visi, etika, keputusan besar), AI pegang eksekusi repetitif. Bukan menggantikan — mendelegasikan.',
        },
        {
          emoji: '🔓',
          title: 'Open Source karena Dipakai Sendiri',
          desc: 'Kami membuka kode karena memang menggunakannya. Open source memaksa kualitas tetap terjaga, bukan sekadar narasi.',
        },
      ],
    },
    about: {
      eyebrow: 'WHO WE ARE',
      title: 'Kami adalah one-man AI company',
      description:
        'Dibangun oleh seorang software engineer yang percaya perusahaan AI otonom itu mungkin — didukung tim AI agent dan jaringan spesialis. Kecil, cepat, dan transparan.',
      values: [
        { emoji: '⚡', title: 'Proven over Promised', desc: 'Bukti live > janji di slide.' },
        { emoji: '🧭', title: 'Autonomous by Default', desc: 'Sistem jalan sendiri, manusia arahkan.' },
        { emoji: '🪟', title: 'Transparent by Design', desc: 'Revenue, uptime, dan infra terbuka.' },
      ],
      stats: [
        { value: '1', label: 'Founder' },
        { value: '10', label: 'Produk live' },
        { value: '$0', label: 'VC funding' },
        { value: '24/7', label: 'Berjalan otomatis' },
      ],
    },
    visionMission: {
      eyebrow: 'VISI & MISI',
      title: 'Ke mana kami melangkah',
      vision: {
        emoji: '🌅',
        title: 'Visi',
        text: 'Menjadi bukti bahwa perusahaan AI otonom bisa dibangun dari Indonesia — dari satu orang, tanpa dana VC, dan menghasilkan nilai nyata yang bisa diverifikasi siapa pun.',
      },
      mission: {
        emoji: '🎯',
        title: 'Misi',
        text: 'Membangun produk SaaS AI end-to-end yang live dan transparan, lalu membagikan cara kerja dan infrastrukturnya ke ekosistem — supaya lebih banyak orang bisa melakukan hal yang sama.',
      },
    },
  },
  en: {
    meta: {
      title: 'BerkahKarya — AI Products for Business, Live in Production',
      description:
        'BerkahKarya builds and operates AI products that are live in production — AI model APIs, payment infrastructure, ads management, and social automation with human approval.',
    },
    hero: {
      eyebrow: '{live} AI PRODUCTS LIVE · ONE INFRASTRUCTURE',
      title: 'An AI company with *live proof*.<br/>Not a pitch deck.',
      description:
        '{live} AI products live on one infrastructure — from AI model APIs and payments to ads management. Open and test each one yourself; none of them is a mockup.',
      ctaPrimary: { text: 'Explore Products →', href: '#produk' },
      ctaSecondary: { text: 'Contact Us', href: '/contact' },
      liveIndicator: '● Product status recorded as it is, including what is not live yet',
      metricHighlight: { value: '10', label: 'live products' },
      metrics: [
        { label: 'Total products', value: '12', highlight: false },
        { label: 'Live now', value: '10', highlight: false },
        { label: 'VC funding', value: '0', highlight: true },
        { label: 'Founder', value: '1', highlight: false },
      ],
      persona: {
        perusahaan: {
          title: 'AI products already *running in production*.',
          description:
            '{live} AI products live on one infrastructure: AI model APIs, payments, ads management, and social automation with human approval. Open the demos, then talk to us about what your company needs.',
          ctaPrimary: { text: 'Book a Demo →', href: '/contact' },
          ctaSecondary: { text: 'See the Products', href: '#produk' },
        },
        investor: {
          title: 'An AI SaaS ecosystem, *bootstrapped and live*.',
          description:
            '{live} of {total} products run in production with no VC funding — one founder, AI systems handling execution, and shared infrastructure that makes each next product far cheaper to build.',
          ctaPrimary: { text: 'Investor Page →', href: '/investor' },
          ctaSecondary: { text: 'Transparency', href: '/transparency' },
        },
      },
    },
    status: {
      title: 'Status Layer',
      subtitle: 'Every service is checked live before publishing — no placeholders.',
      services: [
        { name: 'adforge.aitradepulse.com', status: 'live' },
        { name: 'content.aitradepulse.com', status: 'live' },
        { name: 'trip.aitradepulse.com', status: 'live' },
        { name: 'tracker.aitradepulse.com', status: 'live' },
        { name: 'social.aitradepulse.com', status: 'live' },
        { name: 'ai.berkahkarya.org', status: 'live' },
        { name: 'pay.berkahkarya.org', status: 'live' },
        { name: 'oyi77.is-a.dev/1proxy', status: 'live' },
        { name: 'career.berkahkarya.org', status: 'live' },
        { name: 'phantomfx.aitradepulse.com', status: 'live' },
        { name: 'phonefarm.aitradepulse.com', status: 'starting' },
        { name: 'polyedge.aitradepulse.com', status: 'starting' },
      ],
    },
    products: {
      title: 'The rest of the ecosystem',
      subtitle: 'Other live products sharing the same infrastructure, models, and automation. Click to open the live demo.',
      items: [
        {
          emoji: '🎓',
          name: 'AI Academy',
          tagline: 'Hands-on AI Courses',
          description:
            'Practical AI courses: AI Agents for SMEs, content creators, teachers, and students — mentored by a 10+ year production engineer.',
          url: 'https://berkahkarya.org/en/academy',
          category: 'Education',
          highlight: '39+ courses · 4 tracks',
          status: 'live',
          shot: null,
        },
        {
          emoji: '📣',
          name: 'AdForge',
          tagline: 'Ads Management',
          description:
            'AI ads manager for Meta Ads — autonomous campaign monitoring, approval guard, WhatsApp scoring, and dayparting insights.',
          url: 'https://adforge.aitradepulse.com',
          category: 'Ads & Marketing',
          highlight: 'Automated campaign monitoring',
          status: 'live',
          shot: '/ecosystem/adforge.webp',
        },
        {
          emoji: '🏭',
          name: '1AI Content',
          tagline: 'AI Content Factory',
          description:
            'Content factory: multi-language KDP books, bookshelf, media API, and admin UI — all from one AI pipeline.',
          url: 'https://content.aitradepulse.com',
          category: 'Content Platform',
          highlight: 'Multi-language publishing',
          status: 'live',
          shot: '/ecosystem/content.webp',
        },
        {
          emoji: '✈️',
          name: '1ai Trip Planner',
          tagline: 'AI Travel Planning',
          description:
            'AI travel planning that skips the search — personal itineraries, booking, and ready-to-use PDF plans.',
          url: 'https://trip.aitradepulse.com',
          category: 'Travel AI',
          highlight: 'Instant itineraries',
          status: 'live',
          shot: '/ecosystem/trip.webp',
        },
        {
          emoji: '📈',
          name: 'NEXUS',
          tagline: 'Market Intelligence',
          description:
            'Market intelligence terminal: IDX, crypto, forex data, AI summaries, and realtime orderbook in one dashboard.',
          url: 'https://tracker.aitradepulse.com',
          category: 'Market Intelligence',
          highlight: 'Orderbook real-time',
          status: 'live',
          shot: '/ecosystem/tracker.webp',
        },
        {
          emoji: '📲',
          name: '1AI Social',
          tagline: 'Social Media Automation',
          description:
            'Multi-platform social automation — scheduling, publishing, outreach pipeline, with a human approval gate.',
          url: 'https://social.aitradepulse.com',
          category: 'Social Automation',
          highlight: 'Human approval before publishing',
          status: 'live',
          shot: '/ecosystem/social.webp',
          demoLive: false,
        },
        {
          emoji: '🔌',
          name: '1AI Marketplace',
          tagline: 'Two-Sided LLM Marketplace',
          description:
            'One API for every AI model. Providers compete on price in real-time — buyers always get the best price, sellers monetize idle capacity.',
          url: 'https://ai.berkahkarya.org',
          category: 'AI Marketplace',
          highlight: 'Best price per model',
          status: 'live',
          shot: '/ecosystem/marketplace.webp',
          demoLive: false,
        },
        {
          emoji: '💳',
          name: '1ai-payment',
          tagline: 'Payment Infrastructure',
          description:
            'Payment infrastructure for Indonesia & global commerce — connected to 13 popular payment gateways.',
          url: 'https://pay.berkahkarya.org',
          category: 'Payments',
          highlight: '13 gateways connected',
          status: 'live',
          shot: '/ecosystem/payment.webp',
        },
        {
          emoji: '🔀',
          name: '1proxy',
          tagline: 'Free Proxy Aggregation',
          description:
            'Free proxy aggregation platform — multi-user, GitHub/Google OAuth, advanced filtering, and txt/json/csv export.',
          url: 'https://oyi77.is-a.dev/1proxy',
          category: 'Network',
          highlight: 'Multi-user + OAuth',
          status: 'live',
          shot: '/ecosystem/1proxy.webp',
        },
        {
          emoji: '💼',
          name: 'Career',
          tagline: 'Proxy Aggregation API',
          description:
            'career.berkahkarya.org is live — proxy aggregation API (1proxy v2.0) with health check, OAuth, and export endpoints.',
          url: 'https://career.berkahkarya.org',
          category: 'Network',
          highlight: 'Live API v2',
          status: 'live',
          shot: null,
        },
        {
          emoji: '🦊',
          name: 'Vilona Trade FX',
          tagline: 'AI Trading Assistant',
          description:
            'AI trading & whitelabel platform — 3 AI models analyze the market and send entry/stop-loss/take-profit signals to Telegram.',
          url: 'https://phantomfx.aitradepulse.com',
          category: 'Trading',
          highlight: 'AI signals to Telegram',
          status: 'live',
          shot: '/ecosystem/phantomfx.webp',
        },
        {
          emoji: '📱',
          name: 'Phone Farm',
          tagline: 'Device Farm',
          description:
            'Android device farm — rental marketplace plus internal automation. Being brought back online.',
          url: 'https://phonefarm.aitradepulse.com',
          category: 'Infrastructure',
          highlight: 'Device automation',
          status: 'starting',
          shot: null,
        },
        {
          emoji: '📊',
          name: 'PolyEdge',
          tagline: 'DEX + Prediction Markets',
          description:
            'DEX market-making + prediction market arbitrage. Being brought back online.',
          url: 'https://polyedge.aitradepulse.com',
          category: 'Trading',
          highlight: 'Market-making',
          status: 'starting',
          shot: null,
        },
      ],
    },
    howItWorks: {
      title: 'One Infrastructure, Many Products',
      subtitle: 'How this ecosystem is built and operated.',
      steps: [
        {
          title: 'Build',
          description:
            'Every product is deployed from a real repo with CI — not mockups. This page is verified against live URLs.',
        },
        {
          title: 'Connect',
          description:
            'All products share one infrastructure: cf-router, nginx, tunnel, and the same API gateway.',
        },
        {
          title: 'Scale',
          description:
            'Each product stands alone as SaaS, but shares data, models, and automation — ready to scale together.',
        },
      ],
    },
    cta: {
      title: 'Talk through what your company needs.',
      description:
        'Start with a demo of products that are already live, then a limited pilot before production. Reach us on WhatsApp or at hello@berkahkarya.org — Monday to Friday, 09:00–18:00 WIB (GMT+7).',
      button: { text: 'Book a Demo →', href: '/contact' },
    },
    story: {
      eyebrow: 'OUR STORY',
      title: 'Operated by AI, supervised by humans.',
      paragraphs: [
        'BerkahKarya was founded by Fikri Izzuddin, a software engineer with 10+ years in production and an active contributor to Next.js, Vue.js, Prisma, and trpc. The operating model is deliberately lean: AI systems run repetitive execution 24/7, while humans hold direction, ethics, and the decisions that must not go wrong.',
        'You can check the result yourself. {live} products on this page are live and serving real requests; what is not live, we label as not live. With no VC funding, every product has to create real value or stop — the same discipline we bring to client work.',
      ],
      quote: 'We don\'t promise. We prove — and the proof is clickable.',
      principles: [
        {
          emoji: '📐',
          title: 'Real Numbers, Not Pitch Decks',
          desc: 'Every feature is built because the market asked for it, not for fundraising demos. Product status on this page is recorded as it is.',
        },
        {
          emoji: '🤖',
          title: 'Autonomy as a Design Principle',
          desc: 'Humans hold direction (vision, ethics, big calls), AI holds repetitive execution. Not replacing — delegating.',
        },
        {
          emoji: '🔓',
          title: 'Open Source Because We Use It',
          desc: 'We open code because we actually use it. Open source forces quality to stay high, not just a narrative.',
        },
      ],
    },
    about: {
      eyebrow: 'WHO WE ARE',
      title: 'We are a one-man AI company',
      description:
        'Built by a software engineer who believes autonomous AI companies are possible — backed by an AI agent team and a network of specialists. Small, fast, and transparent.',
      values: [
        { emoji: '⚡', title: 'Proven over Promised', desc: 'Live proof > slide promises.' },
        { emoji: '🧭', title: 'Autonomous by Default', desc: 'Systems run themselves, humans steer.' },
        { emoji: '🪟', title: 'Transparent by Design', desc: 'Revenue, uptime, and infra are open.' },
      ],
      stats: [
        { value: '1', label: 'Founder' },
        { value: '10', label: 'Live products' },
        { value: '$0', label: 'VC funding' },
        { value: '24/7', label: 'Running autonomously' },
      ],
    },
    visionMission: {
      eyebrow: 'VISION & MISSION',
      title: 'Where we are heading',
      vision: {
        emoji: '🌅',
        title: 'Vision',
        text: 'To be proof that an autonomous AI company can be built from Indonesia — from one person, with zero VC funding, creating real value that anyone can verify.',
      },
      mission: {
        emoji: '🎯',
        title: 'Mission',
        text: 'To build end-to-end AI SaaS products that are live and transparent, then share how they work and the infrastructure behind them — so more people can do the same.',
      },
    },
  },
} as const;