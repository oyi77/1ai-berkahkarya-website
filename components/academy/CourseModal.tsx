'use client';

import { useEffect } from 'react';
import type { Course, Locale } from './types';
import { WA_PHONE } from './data';
import page from '@/styles/marketing-page.module.css';
import styles from './academy.module.css';

export function CourseModal({
  course,
  locale,
  onClose,
}: {
  course: Course;
  locale: Locale;
  onClose: () => void;
}) {
  const isId = locale === 'id';

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={course.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className={styles.modal}>
        <div className={styles.modalHead}>
          <div>
            <h3 className={page.sectionTitle} style={{ marginBottom: 'var(--space-2)' }}>{course.title}</h3>
            <p className={styles.tagline} style={{ margin: 0 }}>{course.tagline}</p>
          </div>
          <button type="button" className={styles.close} onClick={onClose} aria-label={isId ? 'Tutup' : 'Close'}>
            ✕
          </button>
        </div>

        <p className={page.cardDesc}>{course.description}</p>

        <h4>{isId ? 'Yang akan dipelajari' : 'What you will learn'}</h4>
        <ul className={styles.modalList}>
          {course.topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>

        <h4>{isId ? 'Cocok untuk' : 'Who it suits'}</h4>
        <div className={styles.tagRow}>
          {course.audience.map((a) => (
            <span key={a} className={styles.tag}>{a}</span>
          ))}
        </div>

        <h4>{isId ? 'Hasil akhir' : 'What you leave with'}</h4>
        <ul className={styles.modalList}>
          {course.outcomes.map((o) => (
            <li key={o}>{o}</li>
          ))}
        </ul>

        <div className={styles.courseFoot} style={{ marginTop: 'var(--space-7)' }}>
          <div className={styles.priceRow}>
            <span className={styles.price}>{course.price}</span>
            <span className={styles.perClass}>{isId ? 'per kelas' : 'per class'}</span>
          </div>
          <a
            className={page.btnPrimary}
            href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(course.waText)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            {isId ? `Daftar kelas ${course.title} →` : `Enrol in ${course.title} →`}
          </a>
        </div>
      </div>
    </div>
  );
}
