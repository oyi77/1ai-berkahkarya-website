import { GetStaticPaths, GetStaticProps } from 'next';
import { useState } from 'react';
import Layout from '@/components/Layout';
import MarketingHeader from '@/components/MarketingHeader';
import type { Course, Locale } from '@/components/academy/types';
import { coursesFor, valuePropsFor, WA_PHONE } from '@/components/academy/data';
import { CourseCard } from '@/components/academy/CourseCard';
import { CourseModal } from '@/components/academy/CourseModal';
import styles from '@/styles/marketing-page.module.css';

export type { Course, Locale };

/**
 * Academy on the site's own tokens. This page used to leave the palette
 * entirely — navy background, indigo pill buttons, emoji cards — which
 * is the look styles/colors.css says was deliberately removed, and it
 * ignored its locale, so /en/academy was the Indonesian page.
 *
 * The catalog, the Rp500.000 price, the syllabus modal and the real
 * checkout dialog are all unchanged. Only the theme and the language
 * handling moved.
 */

const COPY = {
  id: {
    metaTitle: 'Academy — BerkahKarya',
    metaDesc:
      'Empat kelas praktik dari praktisi: AI Produktivitas, Meta Ads, Affiliate Marketing, dan AI Coding. Rp500.000 per kelas, jadwal weekend, online atau tatap muka.',
    eyebrow: 'AI Academy',
    title: 'Belajar dari sistem yang benar-benar jalan.',
    lead: 'Kurikulumnya diambil dari pekerjaan yang kami operasikan setiap hari, bukan dari teori yang terdengar rapi. Empat kelas, satu harga yang jelas, dan final project yang wajib — karena skill yang tidak pernah Anda pakai sendiri biasanya hilang dalam sebulan.',
    seeCourses: 'Lihat kelasnya ↓',
    ask: 'Tanya lewat WhatsApp',
    whyEyebrow: 'Cara kelasnya berjalan',
    whyTitle: 'Praktik dulu, sertifikat belakangan',
    catalogEyebrow: 'Katalog',
    catalogTitle: 'Empat kelas, Rp500.000 masing-masing',
    catalogLead:
      'Buka materinya sebelum memutuskan. Setiap kelas mencantumkan topik, untuk siapa kelas itu cocok, dan apa yang Anda bawa pulang — kalau tidak cocok, lebih baik Anda tahu sekarang.',
    instructorEyebrow: 'Pengajar',
    instructorTitle: 'Diajar foundernya langsung',
    instructorBody:
      'Fikri Izzuddin, Lead Instructor dan founder BerkahKarya: software engineer dengan 10+ tahun pengalaman production dan kontributor aktif Next.js, Vue.js, Prisma, dan trpc. Dia mengajar dari sistem yang dia operasikan sendiri, jadi pertanyaan "ini beneran kepakai?" punya jawaban yang bisa ditunjukkan.',
    instructorLink: 'Kenali tim dan sistemnya →',
    ctaEyebrow: 'Belum yakin kelas yang mana?',
    ctaTitle: 'Ceritakan pekerjaan Anda, kami bantu pilihkan.',
    ctaBody:
      'Konsultasi lewat WhatsApp tidak mewajibkan Anda daftar. Kalau ternyata tidak ada kelas yang cocok, kami akan bilang begitu.',
    ctaButton: 'Chat WhatsApp →',
    waText: 'Halo BerkahKarya, saya ingin bertanya soal kelas Academy yang cocok untuk saya.',
  },
  en: {
    metaTitle: 'Academy — BerkahKarya',
    metaDesc:
      'Four hands-on classes taught by a practitioner: AI Productivity, Meta Ads, Affiliate Marketing, and AI Coding. Rp500,000 per class, weekend schedule, online or in person.',
    eyebrow: 'AI Academy',
    title: 'Learn from systems that actually run.',
    lead: 'The curriculum comes from work we operate every day, not from theory that sounds tidy. Four classes, one clear price, and a required final project — because a skill you never use yourself usually evaporates within a month.',
    seeCourses: 'See the classes ↓',
    ask: 'Ask on WhatsApp',
    whyEyebrow: 'How the classes run',
    whyTitle: 'Practice first, certificate later',
    catalogEyebrow: 'Catalog',
    catalogTitle: 'Four classes, Rp500,000 each',
    catalogLead:
      'Open the syllabus before you decide. Every class lists its topics, who it suits, and what you leave with — if it is not a fit, better to know now.',
    instructorEyebrow: 'Instructor',
    instructorTitle: 'Taught by the founder',
    instructorBody:
      'Fikri Izzuddin, Lead Instructor and founder of BerkahKarya: a software engineer with 10+ years in production and an active contributor to Next.js, Vue.js, Prisma, and trpc. He teaches from systems he operates himself, so "does this actually get used?" has an answer he can show you.',
    instructorLink: 'Meet the team and the systems →',
    ctaEyebrow: 'Not sure which class?',
    ctaTitle: 'Tell us about your work and we will help you choose.',
    ctaBody:
      'Asking on WhatsApp does not oblige you to enrol. If none of the classes fit, we will say so.',
    ctaButton: 'Chat on WhatsApp →',
    waText: 'Hello BerkahKarya, I would like to ask which Academy class fits me.',
  },
} as const;

export default function AcademyPage({ locale }: { locale: Locale }) {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const c = COPY[locale];
  const courses = coursesFor(locale);
  const waHref = `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(c.waText)}`;

  return (
    <Layout
      title={c.metaTitle}
      description={c.metaDesc}
      keywords="kursus AI, belajar AI, meta ads course, affiliate marketing, AI coding, kursus online Indonesia"
      hideHeader
    >
      <MarketingHeader />
      <div className={styles.page}>
        <section className={styles.head}>
          <div className={styles.headInner}>
            <span className="eyebrow">{c.eyebrow}</span>
            <h1 className={styles.title}>{c.title}</h1>
            <p className={styles.lead}>{c.lead}</p>
            <div className={styles.actions}>
              <a className={styles.btnPrimary} href="#courses">{c.seeCourses}</a>
              <a className={styles.btnSecondary} href={waHref} target="_blank" rel="noopener noreferrer">
                {c.ask}
              </a>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className="eyebrow">{c.whyEyebrow}</span>
            <h2 className={styles.sectionTitle}>{c.whyTitle}</h2>
            <div className={styles.grid3} style={{ marginTop: 'var(--space-8)' }}>
              {valuePropsFor(locale).map((vp, i) => (
                <article key={vp.title} className={styles.card}>
                  <span className={styles.numeral} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className={styles.cardTitle}>{vp.title}</h3>
                  <p className={styles.cardDesc}>{vp.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section} id="courses">
          <div className={styles.inner}>
            <span className="eyebrow">{c.catalogEyebrow}</span>
            <h2 className={styles.sectionTitle}>{c.catalogTitle}</h2>
            <p className={styles.sectionLead}>{c.catalogLead}</p>
            <div className={styles.grid2}>
              {courses.map((course, i) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  index={i}
                  locale={locale}
                  onDetail={() => setSelectedCourse(course)}
                />
              ))}
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className="eyebrow">{c.instructorEyebrow}</span>
            <h2 className={styles.sectionTitle}>{c.instructorTitle}</h2>
            <p className={styles.lead}>{c.instructorBody}</p>
            <p style={{ marginTop: 'var(--space-5)' }}>
              <a className={styles.link} href={`/${locale}/team`}>{c.instructorLink}</a>
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.inner}>
            <span className="eyebrow">{c.ctaEyebrow}</span>
            <h2 className={styles.sectionTitle}>{c.ctaTitle}</h2>
            <p className={styles.lead}>{c.ctaBody}</p>
            <div className={styles.actions}>
              <a className={styles.btnPrimary} href={waHref} target="_blank" rel="noopener noreferrer">
                {c.ctaButton}
              </a>
            </div>
          </div>
        </section>
      </div>

      {selectedCourse && (
        <CourseModal course={selectedCourse} locale={locale} onClose={() => setSelectedCourse(null)} />
      )}
    </Layout>
  );
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: [{ params: { locale: 'id' } }, { params: { locale: 'en' } }],
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => ({
  props: { locale: (params?.locale as Locale) || 'id' },
});
