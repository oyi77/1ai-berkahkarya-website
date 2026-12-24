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
          <span className="eyebrow">{eyebrow || (isId ? 'EKOSISTEM' : 'ECOSYSTEM')}</span>
          <h2 id="ecosystem-title" className={styles.title}>{title}</h2>
          <p className={styles.subtitle}>{subtitle}</p>
        </div>

        <div className={styles.bento}>
          {items.map((item, idx) => {
            // Equal cards. The bento spans left 1AI Content half empty
            // and Career worse, and the size differences didn't mean
            // anything — they were index arithmetic, not importance.
            const sizeClass = styles.card;

            return (
              <a
                key={item.name}
                href={item.demoLive === false
                  ? `https://wa.me/6285732740006?text=${encodeURIComponent(isId ? `Halo, saya mau minta demo terpandu ${item.name}.` : `Hello, I would like a guided demo of ${item.name}.`)}`
                  : item.url}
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
                      width={1440}
                      height={900}
                      loading="lazy"
                    />
                  </div>
                ) : (
                  <span
                    className={`${styles.iconTile} ${item.status === 'starting' ? styles.iconTileStarting : ''}`}
                    aria-hidden="true"
                  >
                    {/* No screenshot yet for this product, so it gets
                        its initials rather than an emoji in a box. */}
                    {item.name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase()}
                  </span>
                )}
                <span className={styles.category}>
                  {item.status === 'live' && <span className={styles.liveDot} aria-hidden="true" />}
                  {item.category}{item.status === 'live' ? ' · LIVE' : ''}
                </span>
                <h3 className={styles.name}>{item.name}</h3>
                <span className={styles.tagline}>{item.tagline}</span>
                <p className={styles.desc}>{item.description}</p>
                <span className={styles.highlight}>{item.highlight}</span>
                <span className={styles.link}>
                  <span className={styles.linkText}>{item.status === 'live' && item.demoLive !== false ? (isId ? 'Buka demo live' : 'Open live demo') : (isId ? 'Demo terpandu — hubungi kami' : 'Guided demo — contact us')}</span>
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
