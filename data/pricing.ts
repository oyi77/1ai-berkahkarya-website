/**
 * Only prices we can stand behind.
 *
 * The previous version of this file listed "1AI — API AI" and "VFIT" at
 * Rp 75.000/bulan each. Those numbers don't appear anywhere else in the
 * repo, VFIT isn't a product on the homepage, and the LP data carries
 * several other, mutually contradictory price lists. PR 2 therefore
 * shows the two subscription prices Paijo confirmed for this page plus
 * the Academy class price that components/academy/data.ts already
 * charges, and routes everything else to a conversation instead of
 * printing a number nobody verified. Restoring 1AI/VFIT is a one-file
 * change once Paijo confirms what they cost today.
 *
 * Feature lines stay at the level the product names and the homepage
 * copy support. No quotas, seats, SLAs, or discounts were invented to
 * make the cards look fuller.
 */
export const pricingData = {
  id: {
    meta: {
      title: 'Harga — BerkahKarya',
      description:
        'AI Agent UMKM Rp149rb/bulan dan AI Content Studio Rp99rb/bulan. Untuk perusahaan, harga mengikuti cakupan pilot — mulai dari demo produk yang sudah live.',
    },
    hero: {
      eyebrow: 'Harga',
      title: 'Dua langganan yang jelas harganya, sisanya kami hitung bersama.',
      description:
        'Halaman ini hanya memuat harga yang bisa kami pertanggungjawabkan hari ini. Produk lain di ekosistem ini live, tapi harganya bergantung pada volume dan cakupan Anda, jadi kami tidak akan mengarang angka supaya tabelnya terlihat lengkap.',
    },
    plansEyebrow: 'Langganan',
    plansTitle: 'Mulai sendiri, tanpa panggilan penjualan',
    plans: [
      {
        name: 'AI Agent UMKM',
        price: 'Rp149rb',
        unit: '/ bulan',
        desc: 'Agen AI untuk operasional usaha kecil dan menengah — pekerjaan repetitif pindah ke sistem, Anda tetap memegang keputusan yang berisiko.',
        features: [
          'Agen AI yang bekerja di alur operasional usaha Anda',
          'Approval manusia sebelum aksi keluar dijalankan',
          'Berbagi infrastruktur yang sama dengan produk BerkahKarya lainnya',
          'Dukungan lewat WhatsApp pada jam kerja',
        ],
        cta: 'Tanya & mulai lewat WhatsApp →',
        href: 'https://wa.me/6285732740006?text=Halo%20BerkahKarya%2C%20saya%20ingin%20mulai%20AI%20Agent%20UMKM%20(Rp149rb%2Fbulan).',
        external: true,
      },
      {
        name: 'AI Content Studio',
        price: 'Rp99rb',
        unit: '/ bulan',
        desc: 'Pembuatan konten dengan AI untuk penjual dan kreator yang tidak punya tim konten — dari foto produk sampai konten yang siap tayang.',
        features: [
          'Konten dibuat AI dari bahan yang sudah Anda punya',
          'Anda meninjau hasilnya sebelum apa pun tayang',
          'Berbagi infrastruktur yang sama dengan produk BerkahKarya lainnya',
          'Dukungan lewat WhatsApp pada jam kerja',
        ],
        cta: 'Tanya & mulai lewat WhatsApp →',
        href: 'https://wa.me/6285732740006?text=Halo%20BerkahKarya%2C%20saya%20ingin%20mulai%20AI%20Content%20Studio%20(Rp99rb%2Fbulan).',
        external: true,
      },
    ],
    note: 'Detail kuota dan batas pemakaian tiap langganan kami sampaikan tertulis sebelum Anda membayar, bukan sesudahnya. Kalau kebutuhan Anda lebih besar dari kedua paket ini, jalur perusahaan di bawah biasanya lebih murah daripada menumpuk langganan.',
    enterprise: {
      eyebrow: 'Perusahaan',
      title: 'Harga mengikuti cakupan pilot, bukan brosur',
      body: 'API model AI, infrastruktur pembayaran, monitoring iklan, dan otomasi proses bisnis kami hargai setelah melihat volume dan alur kerja Anda. Urutannya selalu sama: demo produk yang sudah live, pilot terbatas dengan approval manusia tetap menyala, lalu angka untuk production berdasarkan apa yang benar-benar terbukti di pilot.',
      points: [
        'Demo lebih dulu, tanpa komitmen',
        'Pilot satu alur kerja, cakupan kecil',
        'Harga production disepakati dari hasil pilot',
      ],
      cta: { text: 'Jadwalkan Demo →', href: '/contact' },
      secondary: { text: 'Lihat produk yang live', href: '/#produk' },
    },
    also: {
      eyebrow: 'Jalur lain',
      title: 'Academy, partnership, dan akses riset',
      items: [
        {
          title: 'Kelas Academy — Rp500.000 per kelas',
          desc: 'Empat kelas praktik: AI Produktivitas, Meta Ads, Affiliate Marketing, dan AI Coding. Jadwal weekend, online atau tatap muka, dengan final project.',
          linkText: 'Lihat kelasnya →',
          href: '/academy',
        },
        {
          title: 'Partnership & investor',
          desc: 'Komunikasi langsung tentang kerja sama atau minat investasi. Kami bootstrapped dan produknya bisa Anda periksa sendiri sebelum bicara angka.',
          linkText: 'Hubungi kami →',
          href: '/contact',
        },
        {
          title: 'Pelajar & riset',
          desc: 'Minta akses trial untuk keperluan riset atau pembelajaran. Ceritakan yang sedang Anda kerjakan, kami jawab terus terang bisa atau tidak.',
          linkText: 'Minta akses →',
          href: '/contact',
        },
      ],
    },
  },
  en: {
    meta: {
      title: 'Pricing — BerkahKarya',
      description:
        'AI Agent for SMEs at Rp149k/month and AI Content Studio at Rp99k/month. For companies, price follows the pilot scope — start with a demo of products that are already live.',
    },
    hero: {
      eyebrow: 'Pricing',
      title: 'Two subscriptions with clear prices. The rest we work out together.',
      description:
        'This page only carries prices we can stand behind today. The other products in the ecosystem are live, but what they cost depends on your volume and scope, and we would rather say that than invent numbers to make a table look complete.',
    },
    plansEyebrow: 'Subscriptions',
    plansTitle: 'Start on your own, no sales call required',
    plans: [
      {
        name: 'AI Agent for SMEs',
        price: 'Rp149k',
        unit: '/ month',
        desc: 'An AI agent for small and medium business operations — repetitive work moves to a system, while you keep hold of the risky decisions.',
        features: [
          'An AI agent working inside your operational workflows',
          'Human approval before outward actions run',
          'The same shared infrastructure as the other BerkahKarya products',
          'WhatsApp support during working hours',
        ],
        cta: 'Ask and start on WhatsApp →',
        href: 'https://wa.me/6285732740006?text=Hello%20BerkahKarya%2C%20I%20would%20like%20to%20start%20with%20AI%20Agent%20for%20SMEs%20(Rp149k%2Fmonth).',
        external: true,
      },
      {
        name: 'AI Content Studio',
        price: 'Rp99k',
        unit: '/ month',
        desc: 'AI content creation for sellers and creators without a content team — from product photos to content that is ready to publish.',
        features: [
          'Content made by AI from material you already have',
          'You review the result before anything goes out',
          'The same shared infrastructure as the other BerkahKarya products',
          'WhatsApp support during working hours',
        ],
        cta: 'Ask and start on WhatsApp →',
        href: 'https://wa.me/6285732740006?text=Hello%20BerkahKarya%2C%20I%20would%20like%20to%20start%20with%20AI%20Content%20Studio%20(Rp99k%2Fmonth).',
        external: true,
      },
    ],
    note: 'We put each subscription’s quotas and usage limits in writing before you pay, not after. If you need more than either plan covers, the company path below is usually cheaper than stacking subscriptions.',
    enterprise: {
      eyebrow: 'Companies',
      title: 'Price follows the pilot scope, not a brochure',
      body: 'We price the AI model API, payment infrastructure, ads monitoring, and business process automation after seeing your volume and workflows. The order is always the same: a demo of products that are already live, a limited pilot with human approval left on, then a production number based on what the pilot actually proved.',
      points: [
        'Demo first, with no commitment',
        'One workflow in the pilot, small scope',
        'Production price agreed from pilot results',
      ],
      cta: { text: 'Book a Demo →', href: '/contact' },
      secondary: { text: 'See the live products', href: '/#produk' },
    },
    also: {
      eyebrow: 'Other paths',
      title: 'Academy, partnerships, and research access',
      items: [
        {
          title: 'Academy classes — Rp500,000 per class',
          desc: 'Four hands-on classes: AI Productivity, Meta Ads, Affiliate Marketing, and AI Coding. Weekend schedule, online or in person, with a final project.',
          linkText: 'See the classes →',
          href: '/academy',
        },
        {
          title: 'Partnerships & investors',
          desc: 'Direct conversation about collaboration or investment interest. We are bootstrapped, and you can inspect the products yourself before anyone talks numbers.',
          linkText: 'Contact us →',
          href: '/contact',
        },
        {
          title: 'Students & research',
          desc: 'Request trial access for research or learning. Tell us what you are working on and we will answer plainly whether we can help.',
          linkText: 'Request access →',
          href: '/contact',
        },
      ],
    },
  },
} as const;
