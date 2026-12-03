'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import TLink from '@/components/site/TLink';
import { PROJECT_TYPES_FOR_FORM } from '@/data/site';
import { getProject, formTypeFor } from '@/data/projects';
import { buildWhatsAppUrl, formatWhatsAppEnquiry, validateEnquiry, type EnquiryErrors } from '@/lib/enquiry';
import { scrollToY } from '@/lib/scroll';
import styles from './ContactForm.module.css';

type Fields = { name: string; phone: string; type: string; loc: string; msg: string };

export default function ContactForm() {
  // /contact?ref=<project-slug> prefills type + message ("Start a project like this").
  const params = useSearchParams();
  // /contact?service=architecture|interiors or ?palette=... prefills message context.
  const ref = getProject(params.get('ref') ?? '');
  const service = { architecture: 'Architecture', interiors: 'Interior design' }[params.get('service') ?? ''];
  const palette = params.get('palette') ?? '';
  const initialMsg = ref
    ? `Reference project: ${ref.name}. `
    : service
      ? `Interested in: ${service}. `
      : palette
        ? `Preferred palette: ${palette}. `
        : '';

  const [f, setF] = useState<Fields>({ name: '', phone: '', type: ref ? formTypeFor(ref) : '', loc: '', msg: initialMsg });
  const [err, setErr] = useState<EnquiryErrors>({});
  const [waUrl, setWaUrl] = useState('');
  const [sent, setSent] = useState(false);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = e.target.value;
    setF((s) => ({ ...s, [k]: v }));
    setErr((s) => ({ ...s, [k]: undefined }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er = validateEnquiry(f, { requireType: true, requireLoc: true, requireMsg: true, minMsgLength: 10 });
    setErr(er);
    if (Object.keys(er).length) return;

    const text = formatWhatsAppEnquiry({ ...f, palette: palette || undefined });
    const url = buildWhatsAppUrl(text);
    setWaUrl(url);
    setSent(true);
    window.open(url, '_blank', 'noopener,noreferrer');
    scrollToY(0);
  };

  if (sent) {
    return (
      <div className={styles.sent}>
        <span className="eyebrow">Enquiry ready</span>
        <p>Thank you, {f.name.trim().split(' ')[0]}. Your brief has been prepared for our WhatsApp desk.</p>
        <div className={styles.sentActions}>
          <a href={waUrl} target="_blank" rel="noreferrer" className="btn btn-solid">Open WhatsApp chat <span>↗</span></a>
          <button type="button" className="btn btn-ghost" onClick={() => setSent(false)}>Edit details</button>
        </div>
        <TLink href="/" className="text-link">← Back to the portfolio</TLink>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <label className={styles.field}>
        <span className="eyebrow">Your name *</span>
        <input
          value={f.name}
          onChange={set('name')}
          placeholder="Full name"
          autoComplete="name"
          required
          aria-required="true"
          aria-invalid={!!err.name}
        />
        {err.name && <span className={styles.err} role="alert">{err.name}</span>}
      </label>

      <label className={styles.field}>
        <span className="eyebrow">Mobile number *</span>
        <input
          value={f.phone}
          onChange={set('phone')}
          inputMode="tel"
          autoComplete="tel"
          placeholder="+91 99999 99999"
          required
          aria-required="true"
          aria-invalid={!!err.phone}
        />
        {err.phone && <span className={styles.err} role="alert">{err.phone}</span>}
      </label>

      <fieldset className={styles.field}>
        <legend className="eyebrow">Project type *</legend>
        <div className={styles.chips}>
          {PROJECT_TYPES_FOR_FORM.map((t) => (
            <button
              key={t}
              type="button"
              data-on={f.type === t || undefined}
              aria-pressed={f.type === t}
              onClick={() => { setF((s) => ({ ...s, type: t })); setErr((s) => ({ ...s, type: undefined })); }}
            >
              {t}
            </button>
          ))}
        </div>
        {err.type && <span className={styles.err} role="alert">{err.type}</span>}
      </fieldset>

      <label className={styles.field}>
        <span className="eyebrow">Location *</span>
        <input
          value={f.loc}
          onChange={set('loc')}
          placeholder="Area and city (e.g. Adyar, Chennai)"
          required
          aria-required="true"
          aria-invalid={!!err.loc}
        />
        {err.loc && <span className={styles.err} role="alert">{err.loc}</span>}
      </label>

      <label className={styles.field}>
        <span className="eyebrow">About the space *</span>
        <textarea
          value={f.msg}
          onChange={set('msg')}
          rows={3}
          placeholder="Rooms, area (sq.ft), timeline or budget"
          required
          aria-required="true"
          aria-invalid={!!err.msg}
        />
        {err.msg && <span className={styles.err} role="alert">{err.msg}</span>}
      </label>

      <button type="submit" className={`btn btn-solid ${styles.submit}`}>Send enquiry via WhatsApp <span>↗</span></button>
    </form>
  );
}
