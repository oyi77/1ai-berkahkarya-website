import { GetStaticPaths, GetStaticProps } from 'next';
import Layout from '@/components/Layout';
import MarketingHeader from '@/components/MarketingHeader';
import DemoRequestForm from '@/components/DemoRequestForm';
import { contactData } from '@/data/contact';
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
 * The demo page. This is where "Jadwalkan Demo" lands, so the first
 * screen has to contain a way to talk to a human: WhatsApp, email and
 * Telegram on the left, the request form on the right. The chibi robot
 * that used to own the fold is gone from the enterprise path (the asset
 * file stays where it is).
 */
export default function ContactPage({ locale }: { locale: Locale }) {
  const d = contactData[locale];
  return (
    <Layout title={d.meta.title} description={d.meta.description} hideHeader hideWhatsAppBubble>
      <MarketingHeader />
      <div className={styles.page}>
        <section className={`${styles.head} ${styles.headFlush}`}>
          <div className={styles.headInner}>
            <span className="eyebrow">{d.hero.eyebrow}</span>
            <h1 className={styles.title}>{d.hero.title}</h1>
            <p className={styles.lead}>{d.hero.description}</p>
            {/* The two fastest routes to a human, in the first screen
                at every width. Everything else on the page is detail. */}
            <div className={styles.actions}>
              <a className={styles.btnPrimary} href={d.channels[0].href} target="_blank" rel="noopener noreferrer">
                {locale === 'id' ? 'Chat WhatsApp →' : 'Chat on WhatsApp →'}
              </a>
              <a className={styles.btnSecondary} href={d.channels[1].href}>
                hello@berkahkarya.org
              </a>
              <a className={styles.btnSecondary} href={d.channels[2].href} target="_blank" rel="noopener noreferrer">
                Telegram
              </a>
            </div>
          </div>
        </section>

        <section className={`${styles.section} ${styles.sectionTight}`} aria-label={d.channelsTitle}>
          <div className={styles.inner}>
            <div className={styles.contactGrid}>
              <div>
                <h2 className={styles.sectionTitle}>{d.channelsTitle}</h2>
                <ul className={styles.channelList}>
                  {d.channels.map((ch) => (
                    <li key={ch.name} className={styles.channel}>
                      <a
                        href={ch.href}
                        {...(ch.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      >
                        <span className={styles.channelName}>{ch.name}</span>
                        <span className={styles.channelArrow} aria-hidden="true">→</span>
                        <span className={styles.channelDesc}>{ch.desc}</span>
                        <span className={styles.channelValue}>{ch.value}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
              <DemoRequestForm locale={locale} />
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className="eyebrow">{d.next.eyebrow}</span>
            <h2 className={styles.sectionTitle}>{d.next.title}</h2>
            <div className={styles.grid3} style={{ marginTop: 'var(--space-8)' }}>
              {d.next.steps.map((step, i) => (
                <article key={step.title} className={styles.card}>
                  <span className={styles.numeral} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className={styles.cardTitle}>{step.title}</h3>
                  <p className={styles.cardDesc}>{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className="eyebrow">{d.facts.eyebrow}</span>
            <h2 className={styles.sectionTitle}>{d.facts.title}</h2>
            <ul className={styles.factList} style={{ marginTop: 'var(--space-7)', maxWidth: '76ch' }}>
              {d.facts.items.map((item) => (
                <li key={item.strong}>
                  <strong>{item.strong}</strong>
                  {item.rest}
                </li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </Layout>
  );
}
