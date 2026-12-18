import { GetStaticPaths, GetStaticProps } from 'next';
import Layout from '@/components/Layout';
import MarketingHeader from '@/components/MarketingHeader';
import { teamData } from '@/data/team';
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
 * Founder first, systems second, and never the two mixed in one grid.
 * No anime portraits, no invented employees, no generated face: the
 * monogram box is photo-shaped so a real founder photo drops straight
 * in during Phase C.
 */
export default function TeamPage({ locale }: { locale: Locale }) {
  const d = teamData[locale];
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
            <span className="eyebrow">{d.founder.eyebrow}</span>
            <div className={styles.founder}>
              <div className={styles.monogram} aria-hidden="true">
                <span className={styles.monogramLetters}>{d.founder.monogram}</span>
                <span className={styles.monogramCaption}>{d.founder.monogramCaption}</span>
              </div>
              <div>
                <h2 className={styles.sectionTitle} style={{ marginBottom: 'var(--space-2)' }}>
                  {d.founder.name}
                </h2>
                <p className={styles.meta} style={{ color: 'var(--accent)', marginBottom: 'var(--space-6)' }}>
                  {d.founder.role}
                </p>
                {d.founder.paragraphs.map((p) => (
                  <p key={p.slice(0, 32)} className={styles.lead} style={{ marginBottom: 'var(--space-5)' }}>
                    {p}
                  </p>
                ))}
                <ul className={styles.credentialList}>
                  {d.founder.credentials.map((c) => (
                    <li key={c.label}>
                      <span>{c.label}</span>
                      <span>{c.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className="eyebrow">{d.systems.eyebrow}</span>
            <h2 className={styles.sectionTitle}>{d.systems.title}</h2>
            <p className={styles.sectionLead}>{d.systems.lead}</p>
            <ul className={styles.systemTable}>
              {d.systems.items.map((system) => (
                <li key={system.name}>
                  <span className={styles.systemName}>{system.name}</span>
                  <p className={styles.systemDesc}>{system.desc}</p>
                  <p className={styles.gate}>
                    <span className={styles.meta}>{d.systems.gateLabel}</span>
                    {system.gate}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className="eyebrow">{d.network.eyebrow}</span>
            <h2 className={styles.sectionTitle}>{d.network.title}</h2>
            <p className={styles.lead}>{d.network.body}</p>
            <div className={styles.actions}>
              <a className={styles.btnPrimary} href={`/${locale}${d.network.cta.href}`}>
                {d.network.cta.text}
              </a>
              <a className={styles.btnSecondary} href={`/${locale}${d.network.secondary.href}`}>
                {d.network.secondary.text}
              </a>
            </div>
          </div>
        </section>
      </div>
    </Layout>
  );
}
