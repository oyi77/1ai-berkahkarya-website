'use client';

/**
 * Enterprise homepage sections: the company film, flagship products,
 * operations/trust, a short capabilities list, and a compact Academy strip.
 *
 * Copy rule: no invented proof. Every number here already exists in the
 * repo (product data, LP metadata, contact data) or is derived from the
 * products array by the homepage.
 */

import { useRef, useState } from 'react';
import { trackCTAClick } from '@/lib/tracking';
import type { SaasProduct } from '@/data/ecosystem-saas';
import styles from './EnterpriseSections.module.css';

type Locale = 'id' | 'en';

/* ── Company film ────────────────────────────────────────────────────────
   The 42-second voiced film (Indonesian narration, burned-in Indonesian
   captions) sits between the hero and the flagship cards: the hero makes
   the claim, the film shows it, and the cards below are the clickable
   detail the film ends on. It shows for both personas — the company /
   investor toggle only rewrites hero copy, and "11 of 13 live, auditable
   operations" is the same proof either reader came for.

   No autoplay, muted or otherwise: preload="none" behind a real poster,
   so the 6.4MB file costs nothing until someone chooses it, and the
   click that starts it is also the consent to hear the narration.
   Native controls take over from there. Subtitle tracks ship in both
   languages but default off — the burned captions are already on
   screen, so turning a VTT track on by default would stack two caption
   lines; English readers can switch the English track on in the player.

   Deliberately no entrance animation. Reveal and .animate-on-scroll
   don't check prefers-reduced-motion, and a poster doesn't need to
   slide in to be noticed. */

const FILM_TRANSCRIPT = {
  id: [
    'BerkahKarya — produk AI yang sudah jalan di production.',
    '11 dari 13 produk. Live sekarang.',
    'Satu API untuk semua model AI.',
    '13 gateway pembayaran. Satu integrasi.',
    'Kampanye dimonitor terus. Anggaran menunggu approval.',
    'Tidak ada yang tayang tanpa manusia.',
    'Otomasi yang bisa diaudit. Statusnya apa adanya.',
    'Demo, pilot terbatas, baru production.',
    'Kami tidak menjanjikan. Buktinya bisa diklik.',
  ],
  en: [
    'BerkahKarya — AI products already running in production.',
    '11 of 13 products. Live now.',
    'One API for every AI model.',
    '13 payment gateways. One integration.',
    'Campaigns monitored continuously. Budgets wait for approval.',
    'Nothing goes live without a human.',
    'Automation you can audit. Status shown as it is.',
    'Demo, limited pilot, then production.',
    'We don\u2019t make promises. The proof is clickable.',
  ],
} as const;

export function EnterpriseFilm({ locale }: { locale: Locale }) {
  const isId = locale === 'id';
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    trackCTAClick('enterprise_film_play', locale);
    // The click is the user gesture, so playing with sound is allowed.
    // If the browser still refuses, the native controls are already on.
    videoRef.current?.play().catch(() => {});
  };

  return (
    <section className={styles.section} id="film" aria-labelledby="film-title">
      <div className={styles.wrap}>
        <span className="eyebrow">{isId ? 'FILM PERUSAHAAN · 0:42' : 'THE COMPANY FILM · 0:42'}</span>
        <h2 id="film-title" className={styles.title}>
          {isId ? 'Semua yang live, dalam 42 detik' : 'What\u2019s live, in 42 seconds'}
        </h2>
        <p className={styles.subtitle}>
          {isId
            ? 'Empat produk unggulan, cara kami mengoperasikannya, dan jalan dari demo ke production. Detailnya ada tepat di bawah film ini, dan setiap produk bisa dibuka langsung.'
            : 'The four flagship products, how we operate them, and the path from demo to production. The film is in Indonesian, with English subtitles in the player controls; the detail follows right below it, and every product opens live.'}
        </p>
        <div className={styles.filmFrame}>
          <video
            ref={videoRef}
            className={styles.film}
            poster="/videos/berkahkarya-enterprise-poster.jpg"
            preload="none"
            playsInline
            controls={started}
            width={1920}
            height={1080}
            aria-label={
              isId
                ? 'Film perusahaan BerkahKarya, 42 detik, narasi Bahasa Indonesia'
                : 'BerkahKarya company film, 42 seconds, Indonesian narration with optional English subtitles'
            }
          >
            <source src="/videos/berkahkarya-enterprise.mp4" type="video/mp4" />
            {/* The reader's language first in the CC menu; neither is
                default, because the Indonesian captions are burned in. */}
            {(isId ? (['id', 'en'] as const) : (['en', 'id'] as const)).map((lang) => (
              <track
                key={lang}
                kind="subtitles"
                src={`/videos/berkahkarya-enterprise.${lang}.vtt`}
                srcLang={lang}
                label={lang === 'id' ? 'Bahasa Indonesia' : 'English'}
              />
            ))}
          </video>
          {!started && (
            <button
              type="button"
              className={styles.filmPlay}
              onClick={play}
              aria-label={
                isId
                  ? 'Putar film perusahaan BerkahKarya, 42 detik, dengan suara'
                  : 'Play the BerkahKarya company film, 42 seconds, with sound'
              }
            >
              <span className={styles.filmPlayBar}>
                <span className={styles.filmPlayIcon} aria-hidden="true">
                  <svg viewBox="0 0 16 16" width="18" height="18" focusable="false">
                    <path d="M4 2.5v11l9-5.5z" fill="currentColor" />
                  </svg>
                </span>
                <span className={styles.filmPlayLabel}>
                  {isId ? 'Putar film' : 'Play the film'}
                  <span className={styles.filmDuration}>0:42</span>
                </span>
              </span>
            </button>
          )}
        </div>
        <p className={styles.filmMeta}>
          {isId
            ? 'Narasi Bahasa Indonesia, teks sudah ada di video · subtitel Inggris tersedia di kontrol pemutar (CC)'
            : 'Indonesian narration with captions burned in · English subtitles in the player controls (CC), off by default so the two don\u2019t stack'}
        </p>
        <details className={styles.filmTranscript}>
          <summary>{isId ? 'Transkrip narasi' : 'Narration transcript'}</summary>
          <ol>
            {FILM_TRANSCRIPT[locale].map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ol>
        </details>
      </div>
    </section>
  );
}

/* ── Flagship ──────────────────────────────────────────────────────────── */

// Business-outcome copy per flagship. The product facts (URL, screenshot,
// status) still come from data/ecosystem-saas.ts.
const FLAGSHIP_COPY: Record<string, { id: string; en: string }> = {
  '1AI Marketplace': {
    id: 'Satu integrasi API untuk semua model AI, tanpa mengunci perusahaan Anda ke satu provider. Provider bersaing harga secara real-time, jadi biaya per panggilan mengikuti pasar — bukan daftar harga satu vendor.',
    en: 'One API integration for every AI model, without locking your company to a single provider. Providers compete on price in real time, so your cost per call follows the market instead of one vendor\u2019s price list.',
  },
  '1ai-payment': {
    id: 'Infrastruktur pembayaran yang sudah terhubung ke 13 gateway populer untuk Indonesia dan e-commerce global. Tim Anda mengintegrasikan satu sistem, bukan tiga belas.',
    en: 'Payment infrastructure already connected to 13 popular gateways for Indonesia and global commerce. Your team integrates one system instead of thirteen.',
  },
  AdForge: {
    id: 'Monitoring kampanye Meta Ads yang berjalan terus, dengan approval guard sebelum perubahan anggaran dieksekusi. Tim marketing berhenti mengecek dashboard dan mulai mengambil keputusan.',
    en: 'Meta Ads campaign monitoring that runs continuously, with an approval guard before budget changes execute. Your marketing team stops watching dashboards and starts making decisions.',
  },
  '1AI Social': {
    id: 'Penjadwalan dan publikasi media sosial multi-platform dengan satu syarat yang tidak bisa ditawar: tidak ada yang tayang sebelum manusia menyetujuinya.',
    en: 'Multi-platform social scheduling and publishing with one non-negotiable rule: nothing goes out before a human approves it.',
  },
};

export function FlagshipProducts({
  locale,
  items,
}: {
  locale: Locale;
  items: SaasProduct[];
}) {
  const isId = locale === 'id';
  return (
    <section className={styles.section} id="produk" aria-labelledby="flagship-title">
      <div className={styles.wrap}>
        <span className="eyebrow">{isId ? 'PRODUK UNGGULAN' : 'FLAGSHIP PRODUCTS'}</span>
        <h2 id="flagship-title" className={styles.title}>
          {isId ? 'Empat produk yang paling relevan untuk perusahaan' : 'The four products that matter most to companies'}
        </h2>
        <p className={styles.subtitle}>
          {isId
            ? 'Yang demonya terbuka bisa Anda buka sekarang; yang belum, kami tunjukkan langsung lewat demo terpandu. Tidak ada demo yang diatur panggungnya — ini sistem yang sama yang kami operasikan setiap hari.'
            : 'The open demos can be opened right now; for the rest, we show you the system in a guided demo. No staged demos — these are the same systems we operate every day.'}
        </p>
        <div className={styles.grid2}>
          {items.map((item) => (
            <article key={item.name} className={styles.card}>
              {item.shot && (
                <img
                  src={item.shot}
                  alt={`${item.name} dashboard`}
                  className={styles.shot}
                  width={1440}
                  height={900}
                  loading="lazy"
                />
              )}
              <div className={styles.cardBody}>
                <span className={styles.category}>
                  {item.status === 'live' && <span className={styles.liveDot} aria-hidden="true" />}
                  {item.category} · {item.status === 'live' ? 'LIVE' : item.status.toUpperCase()}
                </span>
                <h3 className={styles.cardTitle}>{item.name}</h3>
                <p className={styles.cardDesc}>
                  {FLAGSHIP_COPY[item.name]?.[locale] || item.description}
                </p>
                <p className={styles.highlight}>{item.highlight}</p>
                {item.demoLive === false ? (
                  <a
                    href={`https://wa.me/6285732740006?text=${encodeURIComponent(
                      isId
                        ? `Halo, saya mau minta demo terpandu ${item.name}.`
                        : `Hello, I would like a guided demo of ${item.name}.`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.link} ${styles.stretched}`}
                    onClick={() => trackCTAClick('flagship', `demo-request:${item.name}`)}
                  >
                    {isId ? 'Minta demo terpandu' : 'Request a guided demo'} →
                  </a>
                ) : (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`${styles.link} ${styles.stretched}`}
                    onClick={() => trackCTAClick('flagship', item.url)}
                  >
                    {isId ? 'Buka demo live' : 'Open live demo'} →
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Operations / trust ────────────────────────────────────────────────── */

const OPERATIONS = {
  id: {
    eyebrow: 'CARA KAMI MENGOPERASIKAN',
    title: 'Otomasi yang tetap bisa diaudit manusia',
    cards: [
      {
        title: 'Approval manusia di titik yang berisiko',
        desc: 'Publikasi konten, perubahan anggaran iklan, dan aksi keluar lainnya berhenti di approval gate. AI menyiapkan, manusia memutuskan — dan keputusan itu tercatat.',
      },
      {
        title: 'Sistem berjalan 24/7, statusnya apa adanya',
        desc: 'Produk yang live kami tandai live, yang sedang disiapkan kembali kami tandai belum dibuka untuk demo. Anda melihat status yang sama dengan yang kami lihat.',
      },
      {
        title: 'Satu infrastruktur bersama',
        desc: 'Router, API gateway, dan otomasi yang sama menopang semua produk. Perbaikan di satu tempat mengangkat semuanya, dan produk baru tidak mulai dari nol.',
      },
      {
        title: 'Transparansi sebagai kebiasaan',
        desc: 'Halaman transparansi kami terbuka untuk siapa pun. Kami lebih memilih angka yang bisa diperiksa daripada klaim yang terdengar besar.',
      },
    ],
    stepsTitle: 'Cara engagement biasanya berjalan',
    steps: [
      { title: 'Demo', desc: 'Kami buka produk yang sudah live dan memetakan kebutuhan Anda ke yang sudah ada.' },
      { title: 'Pilot terbatas', desc: 'Satu alur kerja, cakupan kecil, approval manusia tetap menyala. Anda menilai hasilnya sebelum berkomitmen lebih jauh.' },
      { title: 'Production', desc: 'Alur yang terbukti naik ke production dengan monitoring dan jalur eskalasi ke manusia.' },
    ],
    transparency: 'Lihat halaman transparansi →',
  },
  en: {
    eyebrow: 'HOW WE OPERATE',
    title: 'Automation a human can still audit',
    cards: [
      {
        title: 'Human approval where the risk is',
        desc: 'Content publishing, ad budget changes, and other outward actions stop at an approval gate. AI prepares, a human decides — and that decision is on record.',
      },
      {
        title: 'Systems run 24/7, status stated plainly',
        desc: 'Live products are labeled live; products being brought back online are labeled not open for demo. You see the same status we see.',
      },
      {
        title: 'One shared infrastructure',
        desc: 'The same router, API gateway, and automation carry every product. A fix in one place lifts all of them, and a new product never starts from zero.',
      },
      {
        title: 'Transparency as a habit',
        desc: 'Our transparency page is open to anyone. We would rather show numbers you can check than claims that merely sound big.',
      },
    ],
    stepsTitle: 'How an engagement usually runs',
    steps: [
      { title: 'Demo', desc: 'We open products that are already live and map your needs onto what exists.' },
      { title: 'Limited pilot', desc: 'One workflow, small scope, human approval stays on. You judge the result before committing further.' },
      { title: 'Production', desc: 'The workflow that proved itself moves to production with monitoring and an escalation path to a human.' },
    ],
    transparency: 'See the transparency page →',
  },
} as const;

export function Operations({ locale }: { locale: Locale }) {
  const c = OPERATIONS[locale];
  return (
    <section className={`${styles.section} ${styles.light}`} id="operasi" aria-labelledby="operations-title">
      <div className={styles.wrap}>
        <span className="eyebrow">{c.eyebrow}</span>
        <h2 id="operations-title" className={styles.title}>{c.title}</h2>
        <div className={styles.grid2}>
          {c.cards.map((card, i) => (
            <article key={card.title} className={styles.plainCard}>
              <span className={styles.numeral} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className={styles.cardTitle}>{card.title}</h3>
              <p className={styles.cardDesc}>{card.desc}</p>
            </article>
          ))}
        </div>
        <h3 className={styles.stepsTitle}>{c.stepsTitle}</h3>
        <ol className={styles.steps}>
          {c.steps.map((step, i) => (
            <li key={step.title} className={styles.plainCard}>
              <span className={styles.numeral} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h4 className={styles.cardTitle}>{step.title}</h4>
              <p className={styles.cardDesc}>{step.desc}</p>
            </li>
          ))}
        </ol>
        <a
          href={`/${locale}/transparency`}
          className={styles.link}
          onClick={() => trackCTAClick('operations_transparency', `/${locale}/transparency`)}
        >
          {c.transparency}
        </a>
      </div>
    </section>
  );
}

/* ── Capabilities ──────────────────────────────────────────────────────── */

// Six enterprise capabilities, each linking to an existing LP route.
// The full service catalog keeps its LP pages; it just isn't the homepage.
const CAPABILITIES = [
  {
    service: 'one-ai',
    id: { name: '1AI Gateway', desc: 'Akses ChatGPT, Gemini, Claude, dan 50+ model AI lewat satu API.' },
    en: { name: '1AI Gateway', desc: 'Access ChatGPT, Gemini, Claude, and 50+ AI models through one API.' },
  },
  {
    service: 'ai-agent-pro',
    id: { name: 'AI Agent Kustom', desc: 'Agen AI untuk customer service, lead generation, dan alur kerja internal.' },
    en: { name: 'Custom AI Agents', desc: 'AI agents for customer service, lead generation, and internal workflows.' },
  },
  {
    service: 'ai-automation',
    id: { name: 'Otomasi Proses Bisnis', desc: 'Proses repetitif dipindah ke sistem, dengan approval manusia di titik yang berisiko.' },
    en: { name: 'Business Process Automation', desc: 'Repetitive processes move to systems, with human approval where the risk is.' },
  },
  {
    service: 'rev-system',
    id: { name: 'Revenue Automation', desc: 'Pipeline, CRM, billing, dan laporan yang berjalan sebagai satu sistem.' },
    en: { name: 'Revenue Automation', desc: 'Pipeline, CRM, billing, and reporting running as one system.' },
  },
  {
    service: 'security-audit',
    id: { name: 'Audit Keamanan', desc: 'Audit sistem dan penetration testing untuk menemukan celah sebelum orang lain menemukannya.' },
    en: { name: 'Security Audit', desc: 'System audits and penetration testing to find the gaps before someone else does.' },
  },
  {
    service: 'deep-research',
    id: { name: 'Riset Mendalam', desc: 'Riset pasar dan analisis kompetitor dengan sumber yang bisa ditelusuri.' },
    en: { name: 'Deep Research', desc: 'Market research and competitor analysis with sources you can trace.' },
  },
] as const;

export function Capabilities({ locale }: { locale: Locale }) {
  const isId = locale === 'id';
  return (
    <section className={styles.section} id="kemampuan" aria-labelledby="capabilities-title">
      <div className={styles.wrap}>
        <span className="eyebrow">{isId ? 'KEMAMPUAN' : 'CAPABILITIES'}</span>
        <h2 id="capabilities-title" className={styles.title}>
          {isId ? 'Yang bisa kami bangun untuk perusahaan Anda' : 'What we can build for your company'}
        </h2>
        <div className={styles.grid3}>
          {CAPABILITIES.map((cap, i) => (
            <a
              key={cap.service}
              href={`/${locale}/lp/${cap.service}/1/`}
              className={styles.plainCard}
              onClick={() => trackCTAClick('capability', cap.service)}
            >
              <span className={styles.numeral} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3 className={styles.cardTitle}>{cap[locale].name}</h3>
              <p className={styles.cardDesc}>{cap[locale].desc}</p>
              <span className={styles.link}>{isId ? 'Lihat penawaran' : 'See the offer'} →</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Academy, compact ──────────────────────────────────────────────────── */

const TRACKS = {
  id: [
    { name: 'AI Agent untuk UMKM', meta: '12 kursus · Level: Pemula → Mahir' },
    { name: 'AI untuk Pembuatan Konten', meta: '10 kursus · Level: Pemula → Expert' },
    { name: 'Belajar AI untuk Pelajar', meta: '8 kursus · SD · SMP · SMA' },
    { name: 'AI untuk Guru & Pendidik', meta: '9 kursus · Semua level guru' },
  ],
  en: [
    { name: 'AI Agents for SMEs', meta: '12 courses · Level: Beginner → Advanced' },
    { name: 'AI for Content Creation', meta: '10 courses · Level: Beginner → Expert' },
    { name: 'AI for Students', meta: '8 courses · Elementary · Middle · High school' },
    { name: 'AI for Teachers & Educators', meta: '9 courses · All teaching levels' },
  ],
} as const;

export function AcademyCompact({ locale }: { locale: Locale }) {
  const isId = locale === 'id';
  return (
    <section className={styles.section} id="academy" aria-labelledby="academy-compact-title">
      <div className={styles.wrap}>
        <span className="eyebrow">AI ACADEMY</span>
        <h2 id="academy-compact-title" className={styles.title}>
          {isId ? 'Kami juga mengajarkan cara kerjanya' : 'We also teach how it works'}
        </h2>
        <p className={styles.subtitle}>
          {isId
            ? '39+ kursus praktik dalam 4 jalur, dipandu praktisi dengan 10+ tahun pengalaman production. Jalur yang sama yang kami pakai untuk melatih operator sistem kami sendiri.'
            : '39+ hands-on courses across 4 tracks, taught by a practitioner with 10+ years in production. The same tracks we use to train operators of our own systems.'}
        </p>
        <div className={styles.grid2}>
          {TRACKS[locale].map((track) => (
            <a
              key={track.name}
              href={`/${locale}/academy`}
              className={styles.plainCard}
              onClick={() => trackCTAClick('academy_track', track.name)}
            >
              <h3 className={styles.cardTitle}>{track.name}</h3>
              <p className={styles.cardDesc}>{track.meta}</p>
            </a>
          ))}
        </div>
        <a
          href={`/${locale}/academy`}
          className={styles.link}
          onClick={() => trackCTAClick('academy_cta', `/${locale}/academy`)}
        >
          {isId ? 'Lihat semua kursus →' : 'Explore all courses →'}
        </a>
      </div>
    </section>
  );
}
