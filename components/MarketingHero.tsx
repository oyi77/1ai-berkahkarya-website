'use client';

import { trackCTAClick } from '@/lib/tracking';
import styles from './MarketingHero.module.css';

interface CTA {
  text: string;
  href: string;
}

export type Persona = 'perusahaan' | 'investor';

interface PersonaCopy {
  title: string;
  description: string;
  ctaPrimary: CTA;
  ctaSecondary: CTA;
  stats?: Array<{ value: string; label: string }>;
}

interface Props {
  locale?: 'id' | 'en';
  eyebrow: string;
  title: string;
  description: string;
  ctaPrimary: CTA;
  ctaSecondary: CTA;
  liveIndicator: string;
  stats: Array<{ value: string; label: string }>;
  persona?: Persona;
  personaCopy?: { perusahaan: PersonaCopy; investor: PersonaCopy };
  screenshot?: { src: string; alt: string; caption: string };
  onPersonaChange?: (persona: Persona) => void;
}

/**
 * Render the title, wrapping odd-indexed *asterisk* segments in an <em>
 * (italic, no gradient). Non-em segments pass through as-is so `<br/>` works.
 */
function renderTitle(title: string) {
  const html = title
    .split('*')
    .map((part, i) =>
      i % 2 === 1 ? `<em class="${styles.titleEm}">${part}</em>` : part
    )
    .join('');
  return { __html: html };
}

export default function MarketingHero({
  locale = 'id',
  eyebrow,
  title,
  description,
  ctaPrimary,
  ctaSecondary,
  liveIndicator,
  stats,
  persona = 'perusahaan',
  personaCopy,
  onPersonaChange,
  screenshot,
}: Props) {
  const activeCopy =
    personaCopy && personaCopy[persona]
      ? personaCopy[persona]
      : { title, description, ctaPrimary, ctaSecondary };
  const activeStats = ('stats' in activeCopy && activeCopy.stats) || stats;
  const toggleLabels: Record<Persona, string> = locale === 'id'
    ? { perusahaan: 'Untuk Perusahaan', investor: 'Untuk Investor' }
    : { perusahaan: 'For Business', investor: 'For Investors' };
  return (
    <section className={styles.section} aria-labelledby="marketing-hero-title">
      <div className={styles.wrap}>
        {personaCopy && (
          <div
            className={styles.personaToggle}
            role="group"
            aria-label={locale === 'id' ? 'Pilih persona' : 'Select persona'}
          >
            <button
              type="button"
              className={`${styles.personaBtn} ${persona === 'perusahaan' ? styles.personaBtnActive : ''}`}
              aria-pressed={persona === 'perusahaan'}
              onClick={() => onPersonaChange?.('perusahaan')}
            >
              {toggleLabels.perusahaan}
            </button>
            <button
              type="button"
              className={`${styles.personaBtn} ${persona === 'investor' ? styles.personaBtnActive : ''}`}
              aria-pressed={persona === 'investor'}
              onClick={() => onPersonaChange?.('investor')}
            >
              {toggleLabels.investor}
            </button>
          </div>
        )}
        <span className="eyebrow">{eyebrow}</span>
        <h1
          id="marketing-hero-title"
          className={styles.title}
          dangerouslySetInnerHTML={renderTitle(activeCopy.title)}
        />
        <p className={styles.description}>{activeCopy.description}</p>
        <div className={styles.ctaRow} role="group" aria-label="Hero actions">
          <a
            href={activeCopy.ctaPrimary.href}
            className={`${styles.btn} ${styles.btnPrimary}`}
            onClick={() => trackCTAClick('hero_primary', activeCopy.ctaPrimary.href)}
          >
            {activeCopy.ctaPrimary.text}
          </a>
          <a
            href={activeCopy.ctaSecondary.href}
            className={`${styles.btn} ${styles.btnSecondary}`}
            onClick={() => trackCTAClick('hero_secondary', activeCopy.ctaSecondary.href)}
          >
            {activeCopy.ctaSecondary.text}
          </a>
        </div>

        {screenshot && (
          <figure className={styles.shot}>
            <img src={screenshot.src} alt={screenshot.alt} width={1440} height={900} loading="eager" fetchPriority="high" />
            <figcaption>{screenshot.caption}</figcaption>
          </figure>
        )}

        {/* Credibility strip — frameworks the founder contributes to */}
        <ul className={styles.trustStrip} aria-label={locale === 'id' ? 'Framework yang dikontribusi founder' : 'Frameworks the founder contributes to'}>
          {['Next.js', 'Vue.js', 'Prisma', 'trpc'].map((fw) => (
            <li key={fw} className={styles.trustItem}>{fw}</li>
          ))}
          <li className={styles.trustNote}>
            {locale === 'id'
              ? '— dibangun oleh kontributor aktif framework open-source terbesar'
              : '— built by active contributors to the world\'s largest open-source frameworks'}
          </li>
        </ul>

        <div className={styles.statsBlock}>
          <span className={styles.liveChip}>
            <span className={styles.liveDot} aria-hidden="true" />
            {liveIndicator.replace(/^[●•]\s*/, '')}
          </span>

          <div className={styles.statsRow}>
            {activeStats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <span className={styles.statValue}>{stat.value}</span>
                <span className={styles.statLabel}>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
