'use client';

/**
 * Demo request form for /contact.
 *
 * What actually happens on submit, because this matters more than how
 * the form looks: the site is a static export, so Next `/api/*` routes
 * don't run in production at all. `/api/lead` is different — it's a
 * Cloudflare Pages Function (functions/api/lead.ts) that forwards the
 * lead to Telegram, and it fails closed with a 503 when
 * TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID aren't set on the Pages
 * project. We can't tell from the repo whether those secrets exist.
 *
 * So the form never claims a lead was captured unless the Function
 * said so. On any other answer it hands the visitor a WhatsApp and an
 * email link with everything they just typed already filled in, which
 * means the request still reaches a human and nobody retypes anything.
 */

import { useState, type FormEvent } from 'react';
import { trackLead } from '@/lib/tracking/funnel';
import styles from '@/styles/marketing-page.module.css';

type Locale = 'id' | 'en';

/** The number in data/contact.ts, Layout and Footer. */
export const WA_NUMBER = '6285732740006';
export const CONTACT_EMAIL = 'hello@berkahkarya.org';

const COPY = {
  id: {
    title: 'Minta demo',
    note: 'Empat hal saja. Kami balas lewat WhatsApp atau email yang Anda tulis di sini, pada jam kerja Senin–Jumat 09:00–18:00 WIB.',
    name: 'Nama',
    company: 'Perusahaan',
    contact: 'WhatsApp atau email',
    need: 'Yang ingin Anda lihat',
    needPlaceholder: 'Misalnya: API model AI untuk produk kami, atau otomasi CS dengan approval manusia.',
    submit: 'Kirim permintaan demo',
    sending: 'Mengirim…',
    missing: 'Nama dan satu cara menghubungi Anda wajib diisi, supaya kami bisa membalas.',
    okTitle: 'Permintaan Anda sudah masuk.',
    okBody:
      'Kami akan menghubungi Anda pada jam kerja berikutnya untuk menjadwalkan demonya. Kalau butuh lebih cepat, WhatsApp kami langsung — pesannya sudah terisi.',
    failTitle: 'Formulirnya belum bisa mengirim dari situs ini.',
    failBody:
      'Bukan salah Anda, dan isian Anda tidak hilang. Pilih salah satu di bawah: pesan WhatsApp atau emailnya sudah terisi persis seperti yang Anda tulis, tinggal kirim.',
    wa: 'Kirim lewat WhatsApp →',
    email: 'Kirim lewat email →',
    subject: 'Permintaan demo — BerkahKarya',
    intro: 'Halo BerkahKarya, saya ingin menjadwalkan demo.',
    labels: { name: 'Nama', company: 'Perusahaan', contact: 'Kontak', need: 'Kebutuhan' },
  },
  en: {
    title: 'Request a demo',
    note: 'Four fields, that is all. We reply on the WhatsApp number or email you leave here, during working hours: Monday to Friday, 09:00–18:00 WIB (GMT+7).',
    name: 'Name',
    company: 'Company',
    contact: 'WhatsApp or email',
    need: 'What you want to see',
    needPlaceholder: 'For example: the AI model API for our product, or customer-service automation with human approval.',
    submit: 'Send demo request',
    sending: 'Sending…',
    missing: 'We need your name and one way to reach you, otherwise we cannot reply.',
    okTitle: 'Your request is in.',
    okBody:
      'We will contact you in the next working hours to schedule the demo. If you need us sooner, message us on WhatsApp — the message is already filled in.',
    failTitle: 'The form cannot deliver from this site right now.',
    failBody:
      'That is on us, and nothing you typed is lost. Pick one of these: the WhatsApp or email message is already filled in exactly as you wrote it, so you only have to press send.',
    wa: 'Send on WhatsApp →',
    email: 'Send by email →',
    subject: 'Demo request — BerkahKarya',
    intro: 'Hello BerkahKarya, I would like to schedule a demo.',
    labels: { name: 'Name', company: 'Company', contact: 'Contact', need: 'Need' },
  },
} as const;

export default function DemoRequestForm({ locale }: { locale: Locale }) {
  const c = COPY[locale];
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [contact, setContact] = useState('');
  const [need, setNeed] = useState('');
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed' | 'missing'>('idle');

  const message = [
    c.intro,
    name.trim() && `${c.labels.name}: ${name.trim()}`,
    company.trim() && `${c.labels.company}: ${company.trim()}`,
    contact.trim() && `${c.labels.contact}: ${contact.trim()}`,
    need.trim() && `${c.labels.need}: ${need.trim()}`,
  ]
    .filter(Boolean)
    .join('\n');
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  const mailHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(c.subject)}&body=${encodeURIComponent(message)}`;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setState('missing');
      return;
    }
    setState('sending');
    const looksLikeEmail = contact.includes('@');
    try {
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: looksLikeEmail ? contact.trim() : '',
          phone: looksLikeEmail ? '' : contact.trim(),
          // The Function has no company field, so company and need
          // travel together rather than one of them being dropped.
          message: [company.trim() && `${c.labels.company}: ${company.trim()}`, need.trim()]
            .filter(Boolean)
            .join('\n'),
          service: 'Demo request (/contact)',
          url: typeof window !== 'undefined' ? window.location.href : '',
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { success?: boolean };
      if (!res.ok || !data.success) {
        setState('failed');
        return;
      }
      setState('sent');
      try {
        trackLead({
          content_name: 'Demo request',
          content_id: 'contact_demo_form',
          destination: 'lead_form',
          destination_url: typeof window !== 'undefined' ? window.location.href : '',
        });
      } catch {
        // Tracking must never break the one conversion path we have.
      }
    } catch {
      setState('failed');
    }
  };

  if (state === 'sent' || state === 'failed') {
    return (
      <div className={styles.formCard}>
        <h2 className={styles.formTitle}>{c.title}</h2>
        <div className={styles.formStatus} role="status">
          <strong>{state === 'sent' ? c.okTitle : c.failTitle}</strong>
          {state === 'sent' ? c.okBody : c.failBody}
          <div className={styles.actions}>
            <a className={styles.btnPrimary} href={waHref} target="_blank" rel="noopener noreferrer">
              {c.wa}
            </a>
            <a className={styles.btnSecondary} href={mailHref}>
              {c.email}
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.formCard}>
      <h2 className={styles.formTitle}>{c.title}</h2>
      <p className={styles.formNote}>{c.note}</p>
      <form className={styles.form} onSubmit={onSubmit} noValidate>
        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label htmlFor="demo-name">{c.name}</label>
            <input id="demo-name" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className={styles.field}>
            <label htmlFor="demo-company">{c.company}</label>
            <input id="demo-company" name="company" autoComplete="organization" value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>
        </div>
        <div className={styles.field}>
          <label htmlFor="demo-contact">{c.contact}</label>
          <input
            id="demo-contact"
            name="contact"
            autoComplete="email"
            inputMode="email"
            placeholder="+62… / nama@perusahaan.id"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            required
          />
        </div>
        <div className={styles.field}>
          <label htmlFor="demo-need">{c.need}</label>
          <textarea id="demo-need" name="need" placeholder={c.needPlaceholder} value={need} onChange={(e) => setNeed(e.target.value)} />
        </div>
        {state === 'missing' && (
          <p className={styles.formStatus} role="alert">
            {c.missing}
          </p>
        )}
        <button className={styles.btnPrimary} type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? c.sending : c.submit}
        </button>
      </form>
    </div>
  );
}
