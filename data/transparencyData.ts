export const transparencyData = {
  id: {
    meta: {
      title: 'Transparansi — BerkahKarya',
      description:
        'Arsitektur terbuka, metodologi, dan detail partnership untuk investor yang peduli budaya, bukan sekadar angka.',
    },
    hero: {
      eyebrow: 'TRANSPARANSI RADIKAL',
      title: 'Arsitektur Terbuka.\nBukan Pitch Deck.',
      description:
        'Kami membangun untuk customer, bukan investor. Halaman ini menjelaskan arsitektur, metodologi, dan cara verifikasi setiap produk — bukan angka revenue. Angka finansial dibagikan privat via data room.'
    },
    metrics: {
      title: 'Metrik Operasional Live',
      subtitle: 'Status setiap stream dicatat apa adanya. Angka finansial dibagikan via data room, bukan halaman publik.',
      revenueStreams: [
        {
          id: '1ai',
          name: '1AI (API Access)',
          description: 'Semantic caching + compression, 70-90% cheaper',
          status: 'active',
          color: 'var(--teal-primary)',
        },
        {
          id: 'ads',
          name: '1AI-Ads (Campaign Mgmt)',
          description: 'Meta/Google/TikTok autonomous campaigns',
          status: 'active',
          color: 'var(--violet)',
        },
        {
          id: 'affiliate',
          name: '1AI-Affiliate',
          description: 'Full funnel tracking + commission optimization',
          status: 'active',
          color: 'var(--gold)',
        },
        {
          id: 'content',
          name: '1AI-Content + Social',
          description: 'Video generation + multi-platform publishing',
          status: 'active',
          color: 'var(--success)',
        },
        {
          id: 'phonefarm',
          name: '1AI-Phonefarm',
          description: 'Android device rental + automation',
          status: 'planned',
          color: 'var(--violet-light)',
        },
        {
          id: 'services',
          name: 'Jasa & Consulting',
          description: 'R.E.V System builds, audits, custom automation',
          status: 'active',
          color: 'var(--teal-hover)',
        },
      ],
    },
    founder: {
      title: 'Founder: Coder & Builder',
      subtitle: 'Proof of work, bukan title',
      bio: 'Software engineer yang membangun BerkahKarya dari nol menjadi ekosistem 11 produk live dari 13 — tanpa VC, tanpa co-founder, tanpa team besar. 30-60 menit per hari. Output: perusahaan yang jalan sendiri.',
      proof: [
        { label: 'Tahun Pengalaman', value: '10+', detail: 'Full-stack, DevOps, ML engineering, distributed systems' },
        { label: 'Produk Live', value: '11', detail: 'Statusnya dicatat apa adanya, termasuk yang belum live' },
        { label: 'Pendanaan VC', value: '0', detail: 'Bootstrapped penuh sejak 2024' },
        { label: 'Tim', value: '1 + AI', detail: 'Satu founder, AI agents, network spesialis' },
      ],
      philosophy: [
        'Code > Credentials. Ship > Pitch.',
        'Autonomy by design, not accident.',
        'Revenue proves product-market fit. VC proves fundraising skill.',
        'One human at the top. AI everywhere else.',
      ],
    },
    timeline: {
      title: 'Timeline Transparansi',
      subtitle: 'Milestone perusahaan — bukan aktivitas harian',
      events: [
        { date: '2023-Q1', title: 'Konsep BerkahKarya Lahir', description: 'Ide: 1 manusia + AI agents = perusahaan full-stack. Mulai build 1ai-hub core.', type: 'milestone' },
        { date: '2023-Q3', title: 'OmniRoute v1 Live', description: 'Gateway multi-provider AI. Semantic caching menekan biaya API.', type: 'launch' },
        { date: '2024-Q1', title: '1AI Launch', description: 'Produk pertama publik. 100 user pertama via organic/word-of-mouth.', type: 'launch' },
        { date: '2024-Q2', title: '1AI-Ads Autonomous', description: 'Campaign Meta/Google jalan 24/7 tanpa human-in-the-loop. Approval guard aktif.', type: 'milestone' },
        { date: '2024-Q3', title: 'Ekosistem Bertumbuh', description: 'Produk-produk baru live. Semua pipeline autonomous.', type: 'milestone' },
        { date: '2024-Q4', title: 'Ekosistem 10+ Layanan', description: 'Affiliate, Content, Social, Workflow, Phonefarm, Poly-Trader live.', type: 'launch' },
        { date: '2025-Q1', title: 'R.E.V System™ Formalized', description: 'Framework revenue generation terekam & terdokumentasi.', type: 'milestone' },
        { date: '2025-Q2', title: '6 Revenue Stream Aktif', description: 'Team tetap 1 manusia + AI agents.', type: 'milestone' },
        { date: '2025-Q3', title: 'Transparansi Page Live', description: 'Halaman transparansi live. Arsitektur dan metodologi dipublikasikan.', type: 'milestone' },
      ],
    },
    ask: {
      title: 'The Ask — Partnership & Investor',
      subtitle: 'Kami tidak fundraising. Kami membuka akses untuk partner yang aligned.',
      context:
        'BerkahKarya profitable, infinite runway, dan kontrol penuh di tangan founder. Kami tidak butuh dana untuk survival. Kami membuka kesempatan bagi investor/partner yang: (1) paham budaya "Revenue > Funding", (2) bawa value beyond capital (distribusi, enterprise access, strategic M&A), (3) accept minority stake dengan founder control.',
      stage: 'Pre-Seed / Strategic Partner',
      targetRaise: 'Tidak ditentukan — bergantung alignment, bukan target nominal',
      useOfFunds: [
        { category: 'Infrastructure Scale', percentage: 40, detail: 'GPU cluster, edge deployment, multi-region redundancy' },
        { category: 'R&D: Agent Capabilities', percentage: 30, detail: 'Next-gen autonomous agents, multi-modal, longer horizon planning' },
        { category: 'Go-to-Market SEA', percentage: 20, detail: 'Localized products, partnership channels, compliance' },
        { category: 'Talent: AI Researchers', percentage: 10, detail: '2-3 senior AI researchers untuk core agent architecture' },
      ],
      terms: [
        'Founder retains voting control (≥51%)',
        'Board seat: 1 investor, 1 founder, 1 independent',
        'Anti-dilution: weighted average broad-based',
        'Liquidation preference: 1x non-participating',
        'Information rights: monthly metrics, quarterly deep-dive',
        'Pro-rata rights on future rounds',
      ],
      cta: {
        primary: { text: 'Jadwalkan Call Strategis →', href: '/contact?type=partner' },
        secondary: { text: 'Minta Data Room / Pitch Deck →', href: '/contact?type=investor' },
      },
    },
    faq: {
      title: 'FAQ Investor & Partner',
      items: [
        {
          q: 'Mengapa tidak fundraising conventional?',
          a: 'Profitable sejak hari 1, infinite runway, founder control. Fundraising menambah kompleksitas tanpa value strategic value prop yang dibutuhkan. Kami hanya partner dengan yang bawa strategic value beyond capital.',
        },
        {
          q: 'Legalitas entitas & kepemilikan IP?',
          a: 'Detail entitas legal dan kepemilikan IP (code, model, brand, data) kami sediakan dalam data room saat proses procurement / due diligence, supaya yang Anda terima adalah dokumen resminya — bukan ringkasan di halaman publik.',
        },
        {
          q: 'Risiko single-founder?',
          a: 'Bus factor dimitigasi: (1) Semua sistem terdokumentasi & automated (bus factor = 0 untuk ops harian), (2) AI agents sebagai "team" — knowledge distributed in code & prompts, (3) Succession plan terdokumentasi untuk key-person risk, (4) Advisory board teknis & bisnis sudah ada.',
        },
        {
          q: 'Roadmap 12 bulan?',
          a: '(1) 20 layanan otonom, (2) Expand ke SG/MY/TH via localized OmniRoute, (3) Enterprise features: SSO, audit logs, SLA, (4) Agent marketplace: developer bisa deploy agents ke 1ai-hub, (5) R&D: multi-agent planning horizon 30+ hari.',
        },
        {
          q: 'Bagaimana valuation?',
          a: 'Tidak nego via DCF/multiple — nego via alignment. Kami open untuk struktur creative: revenue share, profit participation, token warrant, atau equity minority. Prioritas: partner yang mempercepat roadmap, bukan yang bayar paling tinggi.',
        },
        {
          q: 'Competitive moat?',
          a: '(1) 1ai-hub: central nervous system — orchestrasi multi-agent, (2) OmniRoute: multi-provider gateway dengan semantic caching, (3) Brand: "Revenue > Funding" menarik early adopter yang loyal, (4) Zero external deps = zero supply chain risk.'
        },
      ],
    },
  },
  en: {
    meta: {
      title: 'Transparency — BerkahKarya',
      description:
        'Open architecture, methodology, and partnership details for investors who care about culture, not just returns.',
    },
    hero: {
      eyebrow: 'RADICAL TRANSPARENCY',
      title: 'Open Architecture.\nNot a Pitch Deck.',
      description:
        'We build for customers, not investors. This page explains the architecture, methodology, and how to verify each product — not revenue figures. Financial figures are shared privately via the data room.',
    },
    metrics: {
      title: 'Live Operational Metrics',
      subtitle: 'Each stream status is recorded as it is. Financial figures are shared via the data room, not public pages.',
      revenueStreams: [
        {
          id: '1ai',
          name: '1AI (API Access)',
          description: 'Semantic caching + compression, 70-90% cheaper',
          status: 'active',
          color: 'var(--teal-primary)',
        },
        {
          id: 'ads',
          name: '1AI-Ads (Campaign Mgmt)',
          description: 'Meta/Google/TikTok autonomous campaigns',
          status: 'active',
          color: 'var(--violet)',
        },
        {
          id: 'affiliate',
          name: '1AI-Affiliate',
          description: 'Full funnel tracking + commission optimization',
          status: 'active',
          color: 'var(--gold)',
        },
        {
          id: 'content',
          name: '1AI-Content + Social',
          description: 'Video generation + multi-platform publishing',
          status: 'active',
          color: 'var(--success)',
        },
        {
          id: 'phonefarm',
          name: '1AI-Phonefarm',
          description: 'Android device rental + automation',
          status: 'planned',
          color: 'var(--violet-light)',
        },
        {
          id: 'services',
          name: 'Services & Consulting',
          description: 'R.E.V System builds, audits, custom automation',
          status: 'active',
          color: 'var(--teal-hover)',
        },
      ],
    },
    founder: {
      title: 'Founder: Coder & Builder',
      subtitle: 'Proof of work, not titles',
      bio: 'Software engineer who built BerkahKarya from zero into an ecosystem of 11 live products out of 13 — no VC, no co-founder, no large team. 30-60 minutes/day. Output: a company that runs itself.',
      proof: [
        { label: 'Years Experience', value: '10+', detail: 'Full-stack, DevOps, ML engineering, distributed systems' },
        { label: 'Live Products', value: '11', detail: 'Status recorded as it is, including what is not live yet' },
        { label: 'VC Funding', value: '0', detail: 'Fully bootstrapped since 2024' },
        { label: 'Team', value: '1 + AI', detail: 'One founder, AI agents, specialist network' },
      ],
      philosophy: [
        'Code > Credentials. Ship > Pitch.',
        'Autonomy by design, not accident.',
        'Revenue proves product-market fit. VC proves fundraising skill.',
        'One human at the top. AI everywhere else.',
      ],
    },
    timeline: {
      title: 'Transparency Timeline',
      subtitle: 'Company milestones — not daily activity',
      events: [
        { date: '2023-Q1', title: 'BerkahKarya Concept Born', description: 'Idea: 1 human + AI agents = full-stack company. Started building 1ai-hub core.', type: 'milestone' },
        { date: '2023-Q3', title: 'OmniRoute v1 Live', description: 'Multi-provider AI gateway. Semantic caching cuts API costs.', type: 'launch' },
        { date: '2024-Q1', title: '1AI Launch', description: 'First public product. 100 initial users via organic/word-of-mouth.', type: 'launch' },
        { date: '2024-Q2', title: '1AI-Ads Autonomous', description: 'Meta/Google campaigns running 24/7 without human-in-the-loop. Approval guard active.', type: 'milestone' },
        { date: '2024-Q3', title: 'Growing Ecosystem', description: 'New products live. All pipelines autonomous.', type: 'milestone' },
        { date: '2024-Q4', title: '10+ Service Ecosystem', description: 'Affiliate, Content, Social, Workflow, Phonefarm, Poly-Trader all live.', type: 'launch' },
        { date: '2025-Q1', title: 'R.E.V System™ Formalized', description: 'Revenue generation framework documented.', type: 'milestone' },
        { date: '2025-Q2', title: '6 Active Revenue Streams', description: 'Team still 1 human + AI agents.', type: 'milestone' },
        { date: '2025-Q3', title: 'Transparency Page Live', description: 'Architecture and methodology published.', type: 'milestone' },
      ],
    },
    ask: {
      title: 'The Ask — Partnership & Investor',
      subtitle: 'We are not fundraising. We are opening access for aligned partners.',
      context:
        'BerkahKarya is profitable, infinite runway, and founder-controlled. We do not need capital for survival. We open opportunities for investors/partners who: (1) understand "Revenue > Funding" culture, (2) bring value beyond capital (distribution, enterprise access, strategic M&A), (3) accept minority stake with founder control.',
      stage: 'Pre-Seed / Strategic Partner',
      targetRaise: 'Not fixed — depends on alignment, not nominal target',
      useOfFunds: [
        { category: 'Infrastructure Scale', percentage: 40, detail: 'GPU cluster, edge deployment, multi-region redundancy' },
        { category: 'R&D: Agent Capabilities', percentage: 30, detail: 'Next-gen autonomous agents, multi-modal, longer horizon planning' },
        { category: 'Go-to-Market SEA', percentage: 20, detail: 'Localized products, partnership channels, compliance' },
        { category: 'Talent: AI Researchers', percentage: 10, detail: '2-3 senior AI researchers for core agent architecture' },
      ],
      terms: [
        'Founder retains voting control (≥51%)',
        'Board seat: 1 investor, 1 founder, 1 independent',
        'Anti-dilution: weighted average broad-based',
        'Liquidation preference: 1x non-participating',
        'Information rights: monthly metrics, quarterly deep-dive',
        'Pro-rata rights on future rounds',
      ],
      cta: {
        primary: { text: 'Schedule Strategic Call →', href: '/contact?type=partner' },
        secondary: { text: 'Request Data Room / Pitch Deck →', href: '/contact?type=investor' },
      },
    },
    faq: {
      title: 'Investor & Partner FAQ',
      items: [
        {
          q: 'Why not conventional fundraising?',
          a: 'Profitable from day 1, infinite runway, founder control. Fundraising adds complexity without value prop we need. We only partner with those bringing strategic value beyond capital.',
        },
        {
          q: 'Legal entity & IP ownership?',
          a: 'Legal-entity and IP-ownership details (code, models, brand, data) are provided in the data room during procurement / due diligence, so you receive the official documents rather than a summary on a public page.',
        },
        {
          q: 'Single-founder risk?',
          a: 'Bus factor mitigated: (1) All systems documented & automated (bus factor = 0 for daily ops), (2) AI agents as "team" — knowledge distributed in code & prompts, (3) Documented succession plan for key-person risk, (4) Technical & business advisory board in place.',
        },
        {
          q: '12-month roadmap?',
          a: '(1) 20 autonomous services, (2) Expand to SG/MY/TH via localized OmniRoute, (3) Enterprise features: SSO, audit logs, SLA, (4) Agent marketplace: developers deploy agents to 1ai-hub, (5) R&D: multi-agent planning horizon 30+ days.'
        },
        {
          q: 'How valuation?',
          a: 'Not negotiated via DCF/multiple — negotiated via alignment. Open to creative structures: revenue share, profit participation, token warrant, or minority equity. Priority: partners who accelerate roadmap, not highest bidder.',
        },
        {
          q: 'Competitive moat?',
          a: '(1) 1ai-hub: central nervous system — multi-agent orchestration, (2) OmniRoute: multi-provider gateway with semantic caching, (3) Brand: "Revenue > Funding" attracts loyal early adopters, (4) Zero external deps = zero supply chain risk.',
        },
      ],
    },
  },
} as const;