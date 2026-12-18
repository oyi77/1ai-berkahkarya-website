'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Link from 'next/link';
import styles from './MarketingHeader.module.css';
import { trackCTAClick } from '@/lib/tracking';

interface NavItem {
  slug: string;
  id: string;
  en: string;
}

const navLinks: NavItem[] = [
  { slug: '#produk', id: 'Produk', en: 'Products' },
  { slug: '#kemampuan', id: 'Kemampuan', en: 'Capabilities' },
  { slug: '#operasi', id: 'Operasi', en: 'Operations' },
  { slug: '#cerita', id: 'Cerita', en: 'Story' },
  { slug: '/pricing', id: 'Harga', en: 'Pricing' },
];

/**
 * The one header on the marketing site (PR 2). Homepage, contact, team,
 * pricing and academy all render this; the legacy Header still serves
 * the older service pages.
 *
 * Anchor links are absolute to the locale homepage (/{locale}/#produk),
 * so the same nav works off-home instead of pointing at anchors that
 * don't exist on the page you're standing on.
 */
export default function MarketingHeader() {
  const router = useRouter();
  const locale = (router.query.locale as string) || 'id';
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [router.asPath]);

  // "/id/pricing/" -> "/pricing"; "/" on the homepage.
  const path = router.asPath.split(/[?#]/)[0].replace(/^\/(id|en)/, '').replace(/\/$/, '') || '/';
  const hrefFor = (slug: string) => (slug.startsWith('#') ? `/${locale}/${slug}` : `/${locale}${slug}`);

  const switchLocale = () => {
    const next = locale === 'id' ? 'en' : 'id';
    const rest = router.asPath.replace(/^\/(id|en)/, '') || '/';
    router.push(`/${next}${rest}`);
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <nav className={styles.nav} aria-label="Main">
        <Link href={`/${locale}/`} className={styles.logo}>
          Berkah<span>Karya</span>
        </Link>

        <ul className={styles.links}>
          {navLinks.map((link) => (
            <li key={link.slug}>
              <a
                href={hrefFor(link.slug)}
                className={path === link.slug ? styles.linkActive : undefined}
                aria-current={path === link.slug ? 'page' : undefined}
                onClick={() => trackCTAClick(`nav_${link.slug.replace('#', '')}`, link.slug)}
              >
                {locale === 'id' ? link.id : link.en}
              </a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <button
            onClick={switchLocale}
            className={styles.langBtn}
            aria-label={locale === 'id' ? 'Switch to English (EN)' : 'Switch to Indonesian (ID)'}
          >
            {locale === 'id' ? 'EN' : 'ID'}
          </button>
          <a
            href={`/${locale}/contact`}
            className={styles.ctaBtn}
            onClick={() => trackCTAClick('nav_contact', '/contact')}
          >
            {locale === 'id' ? 'Jadwalkan Demo →' : 'Book a Demo →'}
          </a>
          <button
            className={`${styles.menuBtn} ${mobileOpen ? styles.menuOpen : ''}`}
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Menu"
            aria-expanded={mobileOpen}
          >
            <span className={styles.menuBar} />
            <span className={styles.menuBar} />
          </button>
        </div>
      </nav>

      <div className={`${styles.mobileNav} ${mobileOpen ? styles.mobileNavOpen : ''}`}>
        <ul className={styles.mobileLinks}>
          {navLinks.map((link) => (
            <li key={link.slug}>
              <a
                href={hrefFor(link.slug)}
                className={path === link.slug ? styles.linkActive : undefined}
                aria-current={path === link.slug ? 'page' : undefined}
              >
                {locale === 'id' ? link.id : link.en}
              </a>
            </li>
          ))}
          <li>
            <a href={`/${locale}/contact`} className={styles.mobileCta}>
              {locale === 'id' ? 'Jadwalkan Demo →' : 'Book a Demo →'}
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
