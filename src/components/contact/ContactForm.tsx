'use client';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import TLink from '@/components/site/TLink';
import { PROJECT_TYPES_FOR_FORM } from '@/data/site';
import { getProject, formTypeFor } from '@/data/projects';
import { scrollToY } from '@/lib/scroll';
import styles from './ContactForm.module.css';

type Fields = { name: string; phone: string; type: string; loc: string; msg: string };
type Errors = Partial<Record<keyof Fields, string>>;

export default function ContactForm() {
  // /contact?ref=<project-slug> prefills type + message ("Start a project like this").
  const params = useSearchParams();
  // /contact?service=architecture|interiors prefills the message from the Services section.
  const ref = getProject(params.get('ref') ?? '');
  const service = { architecture: 'Architecture', interiors: 'Interior design' }[params.get('service') ?? ''];
  const [f, setF] = useState<Fields>({ name: '', phone: '', type: ref ? formTypeFor(ref) : '', loc: '', msg: ref ? `Reference: ${ref.name}. ` : service ? `Service: ${service}. ` : '' });
  const [err, setErr] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const v = e.target.value;
    setF((s) => ({ ...s, [k]: v }));
    setErr((s) => ({ ...s, [k]: undefined }));
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    const er: Errors = {};
    if (!f.name.trim()) er.name = 'Please add your name.';
    const ph = f.phone.replace(/\D/g, '').replace(/^91(?=\d{10}$)/, '');
    if (!/^[6-9]\d{9}$/.test(ph)) er.phone = 'Enter a 10-digit mobile number.';
    if (!f.type) er.type = 'Choose a project type.';
    setErr(er);
    if (Object.keys(er).length) return;
    // TODO: POST to /api/enquiry (or form service / WhatsApp Business API).
    setSent(true);
    scrollToY(0);
  };

  if (sent) {
    return (
      <div className={styles.sent}>
        <span className="eyebrow">Enquiry received</span>
        <p>Thank you, {f.name.trim().split(' ')[0]}. A designer will message you on WhatsApp within one working day.</p>
        <TLink href="/" className="text-link">← Back to the portfolio</TLink>
      </div>
    );
  }

  return (
    <form className={styles.form} onSubmit={submit} noValidate>
      <label className={styles.field}>
        <span className="eyebrow">Your name</span>
        <input value={f.name} onChange={set('name')} placeholder="Full name" autoComplete="name" aria-invalid={!!err.name} />
        {err.name && <span className={styles.err}>{err.name}</span>}
      </label>
      <label className={styles.field}>
        <span className="eyebrow">Mobile number</span>
        <input value={f.phone} onChange={set('phone')} inputMode="tel" autoComplete="tel" placeholder="98843 44501" aria-invalid={!!err.phone} />
        {err.phone && <span className={styles.err}>{err.phone}</span>}
      </label>
      <fieldset className={styles.field}>
        <legend className="eyebrow">Project type</legend>
        <div className={styles.chips}>
          {PROJECT_TYPES_FOR_FORM.map((t) => (
            <button key={t} type="button" data-on={f.type === t || undefined} aria-pressed={f.type === t} onClick={() => { setF((s) => ({ ...s, type: t })); setErr((s) => ({ ...s, type: undefined })); }}>{t}</button>
          ))}
        </div>
        {err.type && <span className={styles.err}>{err.type}</span>}
      </fieldset>
      <label className={styles.field}>
        <span className="eyebrow">Location</span>
        <input value={f.loc} onChange={set('loc')} placeholder="Area and city" />
      </label>
      <label className={styles.field}>
        <span className="eyebrow">About the space</span>
        <textarea value={f.msg} onChange={set('msg')} rows={3} placeholder="Rooms, timeline, anything we should know" />
      </label>
      <button type="submit" className={`btn btn-solid ${styles.submit}`}>Send enquiry <span>→</span></button>
    </form>
  );
}
