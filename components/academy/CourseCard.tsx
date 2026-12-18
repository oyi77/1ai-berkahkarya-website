'use client';

import { useState } from 'react';
import type { Course, Locale } from './types';
import { WA_PHONE } from './data';
import CheckoutDialog from '../academy-lp/CheckoutDialog';
import page from '@/styles/marketing-page.module.css';
import styles from './academy.module.css';

export function CourseCard({
  course,
  index,
  locale,
  onDetail,
}: {
  course: Course;
  index: number;
  locale: Locale;
  onDetail: () => void;
}) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const isId = locale === 'id';

  return (
    <article className={page.card}>
      <span className={page.numeral} aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
      <h3 className={page.cardTitle}>{course.title}</h3>
      <p className={styles.tagline}>{course.tagline}</p>
      <p className={page.cardDesc}>{course.description}</p>

      <div className={styles.tagRow}>
        {course.audience.map((a) => (
          <span key={a} className={styles.tag}>{a}</span>
        ))}
      </div>

      <div className={styles.courseFoot}>
        <div className={styles.priceRow}>
          <span className={styles.price}>{course.price}</span>
          <span className={styles.perClass}>{isId ? 'per kelas' : 'per class'}</span>
        </div>
        <div className={styles.cardActions}>
          <button type="button" className={page.btnPrimary} onClick={() => setCheckoutOpen(true)}>
            {isId ? 'Daftar sekarang' : 'Enrol now'}
          </button>
          <button type="button" className={page.btnSecondary} onClick={onDetail}>
            {isId ? 'Lihat materi' : 'See the syllabus'}
          </button>
        </div>
        <a
          className={page.link}
          href={`https://wa.me/${WA_PHONE}?text=${encodeURIComponent(course.waText)}`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {isId ? 'Tanya dulu lewat WhatsApp →' : 'Ask first on WhatsApp →'}
        </a>
      </div>

      {checkoutOpen && (
        <CheckoutDialog
          courseId={course.id}
          courseTitle={course.title}
          priceLabel={course.price}
          locale={locale}
          onClose={() => setCheckoutOpen(false)}
        />
      )}
    </article>
  );
}
