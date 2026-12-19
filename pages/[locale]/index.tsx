import { GetStaticPaths, GetStaticProps } from 'next';
import { useState, useEffect } from 'react';
import Layout from '@/components/Layout';
import MarketingHero, { Persona } from '@/components/MarketingHero';
import StorySection from '@/components/StorySection';
import EcosystemShowcase from '@/components/EcosystemShowcase';
import MarketingCTA from '@/components/MarketingCTA';
import { ecosystemSaasData } from '@/data/ecosystem-saas';
import MarketingHeader from '@/components/MarketingHeader';
import { EnterpriseFilm, FlagshipProducts, Operations, Capabilities, AcademyCompact } from '@/components/EnterpriseSections';

type Locale = 'id' | 'en';

const PERSONA_KEY = 'bk-persona';

function usePersona() {
  const [persona, setPersona] = useState<Persona>('perusahaan');
  useEffect(() => {
    const stored = localStorage.getItem(PERSONA_KEY) as Persona | null;
    // 'pemula' was the old default persona; map it to the company view.
    if (stored === 'investor') setPersona('investor');
    else if (stored) setPersona('perusahaan');
  }, []);
  const update = (p: Persona) => {
    setPersona(p);
    localStorage.setItem(PERSONA_KEY, p);
  };
  return [persona, update] as const;
}

/**
 * Hook: observes element visibility and toggles `is-visible` class.
 * Powers all `.animate-on-scroll` elements.
 */
function useScrollAnimations() {
  useEffect(() => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    if (!('IntersectionObserver' in window)) {
      // Fallback: show everything
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

export const getStaticPaths: GetStaticPaths = async () => ({
  paths: [{ params: { locale: 'id' } }, { params: { locale: 'en' } }],
  fallback: false,
});

export const getStaticProps: GetStaticProps = async ({ params }) => ({
  props: { locale: (params?.locale as Locale) || 'id' },
});

export default function HomePage({ locale }: { locale: Locale }) {
  const d = ecosystemSaasData[locale];
  const href = (h: string) => (h.startsWith('/') ? `/${locale}${h}` : h);
  const [persona, setPersona] = usePersona();
  useScrollAnimations();

  // Counts come from the data array, never from hand-written copy.
  const items = [...d.products.items];
  const live = items.filter((i) => i.status === 'live');
  const starting = items.filter((i) => i.status !== 'live');
  const fill = (s: string) =>
    s.replaceAll('{live}', String(live.length)).replaceAll('{total}', String(items.length));
  const isId = locale === 'id';

  // Proposed flagship set (enterprise relevance) — Paijo to confirm.
  const flagshipNames = ['1AI Marketplace', '1ai-payment', 'AdForge', '1AI Social'];
  const flagship = flagshipNames
    .map((name) => live.find((i) => i.name === name))
    .filter((i): i is (typeof live)[number] => Boolean(i));
  // Academy gets its own compact section, so it isn't repeated here.
  const rest = live.filter((i) => !flagshipNames.includes(i.name) && i.name !== 'AI Academy');

  const companyStats = [
    { value: String(live.length), label: isId ? 'Produk live' : 'Products live' },
    { value: '24/7', label: isId ? 'Sistem berjalan' : 'Systems running' },
    { value: '10+', label: isId ? 'Tahun pengalaman founder' : 'Years of founder experience' },
    { value: '13', label: isId ? 'Gateway pembayaran terhubung' : 'Payment gateways connected' },
  ];
  const investorStats = [
    { value: String(live.length), label: isId ? `Produk live dari ${items.length}` : `Products live of ${items.length}` },
    { value: '0', label: isId ? 'Dana VC' : 'VC funding' },
    { value: '1', label: 'Founder' },
    { value: '24/7', label: isId ? 'Sistem berjalan' : 'Systems running' },
  ];
  const personaCopy = {
    perusahaan: {
      ...d.hero.persona.perusahaan,
      description: fill(d.hero.persona.perusahaan.description),
      ctaPrimary: { ...d.hero.persona.perusahaan.ctaPrimary, href: href(d.hero.persona.perusahaan.ctaPrimary.href) },
      ctaSecondary: { ...d.hero.persona.perusahaan.ctaSecondary, href: href(d.hero.persona.perusahaan.ctaSecondary.href) },
      stats: companyStats,
    },
    investor: {
      ...d.hero.persona.investor,
      description: fill(d.hero.persona.investor.description),
      ctaPrimary: { ...d.hero.persona.investor.ctaPrimary, href: href(d.hero.persona.investor.ctaPrimary.href) },
      ctaSecondary: { ...d.hero.persona.investor.ctaSecondary, href: href(d.hero.persona.investor.ctaSecondary.href) },
      stats: investorStats,
    },
  };

  return (
    <Layout title={d.meta.title} description={d.meta.description} hideHeader>
      <MarketingHeader />
      <MarketingHero
        locale={locale}
        eyebrow={fill(d.hero.eyebrow)}
        title={d.hero.title}
        description={fill(d.hero.description)}
        ctaPrimary={personaCopy.perusahaan.ctaPrimary}
        ctaSecondary={personaCopy.perusahaan.ctaSecondary}
        liveIndicator={d.hero.liveIndicator}
        stats={companyStats}
        persona={persona}
        personaCopy={personaCopy}
        onPersonaChange={setPersona}
        screenshot={{
          src: '/ecosystem/marketplace.webp',
          alt: '1AI Marketplace dashboard',
          caption: isId
            ? '1AI Marketplace — dashboard live di ai.berkahkarya.org'
            : '1AI Marketplace — live dashboard at ai.berkahkarya.org',
        }}
      />

      <EnterpriseFilm locale={locale} />
      <FlagshipProducts locale={locale} items={flagship} />
      <Operations locale={locale} />
      <Capabilities locale={locale} />

      <StorySection
        eyebrow={d.story.eyebrow}
        title={d.story.title}
        paragraphs={[...d.story.paragraphs].map(fill)}
        quote={d.story.quote}
        principles={[...d.story.principles]}
      />

      <EcosystemShowcase
        locale={locale}
        title={d.products.title}
        subtitle={d.products.subtitle}
        items={rest}
        startingItems={starting}
      />

      <AcademyCompact locale={locale} />

      <MarketingCTA
        title={d.cta.title}
        description={d.cta.description}
        button={{ ...d.cta.button, href: href(d.cta.button.href) }}
      />
    </Layout>
  );
}
