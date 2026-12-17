'use client';

import { trackCTAClick } from '@/lib/tracking';
import styles from './EcosystemShowcase.module.css';
import type { SaasProduct } from '@/data/ecosystem-saas';

interface Props {
  title: string;
  subtitle: string;
  items: SaasProduct[];
  startingItems?: SaasProduct[];
  locale?: 'id' | 'en';
  eyebrow?: string;
}

export default function EcosystemShowcase({ title, subtitle, items, startingItems = [], locale = 'id', eyebrow }: Props) {
  const isId = locale === 'id';
  return (
    <section className={styles.section} id="ekosistem" aria-labelledby="ecosystem-title">
      <div className={styles.wrap}>
        <div className={`animate-on-scroll ${styles.heading}`} data-animate="fade-up">
          <span className={styles.eyebrow}>{eyebrow || (isId ? 'EKOSISTEM' : 'ECOSYSTEM')}</span>
          <h2 id="ecosystem-title" className={styles.title}>{title}</h2>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>

        <div className={styles.bento}>
          {items.map((item, idx) => {
            // Bento sizing: first item is large, 3rd and 5th are medium
            let sizeClass = styles.card;
            if (idx === 0) sizeClass = `${styles.card} ${styles.cardLarge}`;
            else if (idx === 2 || idx === 4) sizeClass = `${styles.card} ${styles.cardMedium}`;

            return (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`animate-on-scroll ${sizeClass} ${item.status === 'starting' ? styles.cardStarting : ''}`}
                style={{ animationDelay: `${idx * 80}ms` }}
                onClick={() => trackCTAClick('ecosystem_showcase', item.url)}
              >
                {item.status === 'starting' && (
                  <span className={`${styles.badge} ${styles.badgeStarting}`}>
                    <span className={styles.badgeDot} /> STARTING
                  </span>
                )}
                {item.shot ? (
                  <div className={styles.screenshotWrap}>
                    <img
                      src={item.shot}
                      alt={`${item.name} dashboard`}
                      className={styles.screenshot}
                      loading="lazy"
                    />
                    <div className={styles.screenshotOverlay}>
                      <span className={styles.screenshotUrl}>{item.url}</span>
                      {item.status === 'live' && <span className={styles.screenshotBadge}>LIVE</span>}
                    </div>
                  </div>
                ) : (
                  <span
                    className={`${styles.iconTile} ${item.status === 'starting' ? styles.iconTileStarting : ''}`}
                    aria-hidden="true"
                  >
                    {item.emoji}
                    <span className={styles.iconDot} />
                  </span>
                )}
                <span className={styles.category}>{item.category}</span>
                <h3 className={styles.name}>{item.name}</h3>
                <span className={styles.tagline}>{item.tagline}</span>
                <p className={styles.desc}>{item.description}</p>
                <span className={styles.highlight}>{item.highlight}</span>
                <span className={styles.link}>
                  <span className={styles.linkText}>{item.status === 'live' ? (isId ? 'Buka demo live' : 'Open live demo') : (isId ? 'Belum dibuka untuk demo' : 'Not open for demo yet')}</span>
                  <span className={styles.linkArrow} aria-hidden="true">→</span>
                </span>
              </a>
            );
          })}
        </div>
        {startingItems.length > 0 && (
          <p className={styles.subtitle} style={{ marginTop: '2rem' }}>
            {isId ? 'Sedang disiapkan kembali, belum dibuka untuk demo: ' : 'Being brought back online, not open for demo yet: '}
            {startingItems.map((i) => i.name).join(' · ')}
          </p>
        )}
      </div>
    </section>
  );
}
