import { GetStaticPaths, GetStaticProps } from 'next';
import Layout from '@/components/Layout';
import MarketingHeader from '@/components/MarketingHeader';
import { pricingData } from '@/data/pricing';
import styles from '@/styles/marketing-page.module.css';

type Locale = 'id' | 'en';

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: [{ params: { locale: 'id' } }, { params: { locale: 'en' } }],
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => ({
  props: { locale: (params?.locale as Locale) || 'id' },
});

/**
 * The old page overlapped its own subtitle (a legacy .story-hero with
 * an h1 taller than its line-height allowed), left roughly 300px of
 * empty black before the cards, and printed "• ✓" in front of every
 * feature. It now uses the shared marketing shell, so the rhythm and
 * the type scale are the homepage's by construction.
 */
export default function PricingPage({ locale }: { locale: Locale }) {
  const d = pricingData[locale];
  const local = (href: string) => `/${locale}${href}`;

  return (
    <Layout title={d.meta.title} description={d.meta.description} hideHeader>
      <MarketingHeader />
      <div className={styles.page}>
        <section className={styles.head}>
          <div className={styles.headInner}>
            <span className="eyebrow">{d.hero.eyebrow}</span>
            <h1 className={styles.title}>{d.hero.title}</h1>
            <p className={styles.lead}>{d.hero.description}</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className="eyebrow">{d.plansEyebrow}</span>
            <h2 className={styles.sectionTitle}>{d.plansTitle}</h2>
            <div className={styles.grid2} style={{ marginTop: 'var(--space-8)' }}>
              {d.plans.map((plan) => (
                <article key={plan.name} className={`${styles.card} ${styles.priceCard}`}>
                  <h3 className={styles.cardTitle}>{plan.name}</h3>
                  <p className={styles.price}>
                    <span className={styles.priceValue}>{plan.price}</span>
                    <span className={styles.priceUnit}>{plan.unit}</span>
                  </p>
                  <p className={styles.cardDesc}>{plan.desc}</p>
                  <ul className={styles.featureList}>
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <div className={styles.cardFooter}>
                    <a
                      className={styles.btnPrimary}
                      href={plan.href}
                      {...(plan.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    >
                      {plan.cta}
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <p className={styles.honestNote}>{d.note}</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className="eyebrow">{d.enterprise.eyebrow}</span>
            <div className={styles.enterprise}>
              <div>
                <h2 className={styles.sectionTitle}>{d.enterprise.title}</h2>
                <p className={styles.lead}>{d.enterprise.body}</p>
                <div className={styles.actions}>
                  <a className={styles.btnPrimary} href={local(d.enterprise.cta.href)}>
                    {d.enterprise.cta.text}
                  </a>
                  <a className={styles.btnSecondary} href={local(d.enterprise.secondary.href)}>
                    {d.enterprise.secondary.text}
                  </a>
                </div>
              </div>
              <ul className={styles.featureList} style={{ margin: 0 }}>
                {d.enterprise.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className="eyebrow">{d.also.eyebrow}</span>
            <h2 className={styles.sectionTitle}>{d.also.title}</h2>
            <div className={styles.grid3} style={{ marginTop: 'var(--space-8)' }}>
              {d.also.items.map((item, i) => (
                <a key={item.title} className={styles.card} href={local(item.href)}>
                  <span className={styles.numeral} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  <p className={styles.cardDesc}>{item.desc}</p>
                  <span className={`${styles.link} ${styles.cardFooter}`}>{item.linkText}</span>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
