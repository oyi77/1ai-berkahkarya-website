/**
 * Contact details, all of them already in this repo before PR 2:
 * the WhatsApp number and Telegram bot from Layout/Footer, the email
 * from the homepage CTA, the address from the footer and the
 * Organization JSON-LD, the hours from the PR 1 homepage CTA.
 * Nothing here was invented to fill a layout.
 */
export const contactData = {
  id: {
    meta: {
      title: 'Jadwalkan Demo — BerkahKarya',
      description:
        'Jadwalkan demo produk AI BerkahKarya yang sudah live. WhatsApp, Telegram, atau hello@berkahkarya.org — Senin–Jumat 09:00–18:00 WIB.',
    },
    hero: {
      eyebrow: 'Demo & kontak',
      title: 'Lihat produknya jalan, baru bicara soal kebutuhan Anda.',
      description:
        'Demo kami bukan slide. Kami buka produk yang sudah live, menunjukkan di mana approval manusia berhenti, lalu memetakan kebutuhan Anda ke yang sudah ada — termasuk mengatakan terus terang kalau yang Anda butuhkan belum kami punya.',
    },
    channelsTitle: 'Hubungi kami langsung',
    channels: [
      {
        name: 'WhatsApp',
        desc: 'Cara tercepat sampai ke manusia. Pesan di luar jam kerja tetap masuk, kami balas pada jam kerja berikutnya.',
        value: '+62 857-3274-0006',
        href: 'https://wa.me/6285732740006?text=Halo%20BerkahKarya%2C%20saya%20ingin%20menjadwalkan%20demo.',
        external: true,
      },
      {
        name: 'Email',
        desc: 'Untuk kebutuhan perusahaan, partnership, dan apa pun yang butuh lampiran atau jejak tertulis.',
        value: 'hello@berkahkarya.org',
        href: 'mailto:hello@berkahkarya.org?subject=Permintaan%20demo%20%E2%80%94%20BerkahKarya',
        external: false,
      },
      {
        name: 'Telegram',
        desc: 'Bot kami menjawab pertanyaan dasar kapan saja, termasuk saat manusianya sedang tidak di meja.',
        value: '@berkahkarya_saas_bot',
        href: 'https://t.me/berkahkarya_saas_bot',
        external: true,
      },
    ],
    next: {
      eyebrow: 'Setelah Anda menghubungi',
      title: 'Tiga langkah, tanpa komitmen di depan',
      steps: [
        {
          title: 'Demo',
          desc: 'Kami buka produk yang sudah live dan memetakan kebutuhan Anda ke yang sudah ada. Kalau ada yang belum live, kami bilang belum live.',
        },
        {
          title: 'Pilot terbatas',
          desc: 'Satu alur kerja, cakupan kecil, approval manusia tetap menyala. Anda menilai hasilnya sebelum berkomitmen lebih jauh.',
        },
        {
          title: 'Production',
          desc: 'Alur yang terbukti naik ke production dengan monitoring dan jalur eskalasi ke manusia.',
        },
      ],
    },
    facts: {
      eyebrow: 'Jam kerja & lokasi',
      title: 'Siapa yang membalas, dan kapan',
      items: [
        {
          strong: 'Manusia: Senin–Jumat, 09:00–18:00 WIB.',
          rest: ' Itu jam yang sama yang kami tulis di beranda, dan di luar jam itu pesan WhatsApp dan email tetap kami terima untuk dibalas pada jam kerja berikutnya.',
        },
        {
          strong: 'Sistem AI: 24/7.',
          rest: ' Bot Telegram dan produk-produk yang live tidak ikut libur, tapi keputusan yang berisiko tetap menunggu manusia.',
        },
        {
          strong: 'Kantor: Perumahan Nirwana Regency Blok C12, Jombang, Jawa Timur 61419, Indonesia.',
          rest: ' Kami beroperasi remote-first, jadi demo biasanya lewat panggilan video — Anda melihat sistem yang sama, dari mana pun Anda berada.',
        },
      ],
    },
  },
  en: {
    meta: {
      title: 'Book a Demo — BerkahKarya',
      description:
        'Book a demo of BerkahKarya AI products that are already live. WhatsApp, Telegram, or hello@berkahkarya.org — Monday to Friday, 09:00–18:00 WIB (GMT+7).',
    },
    hero: {
      eyebrow: 'Demo & contact',
      title: 'See the product running, then talk about what you need.',
      description:
        'Our demo is not a slide deck. We open products that are already live, show you where human approval stops the automation, and map your needs onto what exists — including saying plainly when what you need is something we do not have yet.',
    },
    channelsTitle: 'Reach us directly',
    channels: [
      {
        name: 'WhatsApp',
        desc: 'The fastest way to a human. Messages outside working hours still arrive; we answer them in the next working hours.',
        value: '+62 857-3274-0006',
        href: 'https://wa.me/6285732740006?text=Hello%20BerkahKarya%2C%20I%20would%20like%20to%20schedule%20a%20demo.',
        external: true,
      },
      {
        name: 'Email',
        desc: 'For company needs, partnerships, and anything that needs an attachment or a written trail.',
        value: 'hello@berkahkarya.org',
        href: 'mailto:hello@berkahkarya.org?subject=Demo%20request%20%E2%80%94%20BerkahKarya',
        external: false,
      },
      {
        name: 'Telegram',
        desc: 'Our bot answers basic questions at any hour, including when no human is at the desk.',
        value: '@berkahkarya_saas_bot',
        href: 'https://t.me/berkahkarya_saas_bot',
        external: true,
      },
    ],
    next: {
      eyebrow: 'After you get in touch',
      title: 'Three steps, no commitment up front',
      steps: [
        {
          title: 'Demo',
          desc: 'We open products that are already live and map your needs onto what exists. If something is not live, we say it is not live.',
        },
        {
          title: 'Limited pilot',
          desc: 'One workflow, small scope, human approval stays on. You judge the result before committing further.',
        },
        {
          title: 'Production',
          desc: 'The workflow that proved itself moves to production with monitoring and an escalation path to a human.',
        },
      ],
    },
    facts: {
      eyebrow: 'Hours & location',
      title: 'Who replies, and when',
      items: [
        {
          strong: 'Humans: Monday to Friday, 09:00–18:00 WIB (GMT+7).',
          rest: ' Those are the same hours we state on the homepage. Outside them, WhatsApp and email still reach us and get answered in the next working hours.',
        },
        {
          strong: 'AI systems: 24/7.',
          rest: ' The Telegram bot and the live products do not take days off, but risky decisions still wait for a human.',
        },
        {
          strong: 'Office: Perumahan Nirwana Regency Blok C12, Jombang, East Java 61419, Indonesia.',
          rest: ' We operate remote-first, so demos usually happen over a video call — you see the same systems, wherever you are.',
        },
      ],
    },
  },
} as const;
