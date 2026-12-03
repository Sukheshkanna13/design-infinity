'use client';
import { useState } from 'react';
import Reveal from '@/components/ui/Reveal';
import { OPEN_ROLES, SITE } from '@/data/site';
import {
  buildCareerMailtoUrl,
  buildWhatsAppUrl,
  formatCareerWhatsApp,
  validateCareerApplication,
  type EnquiryErrors,
} from '@/lib/enquiry';
import styles from './CareersSection.module.css';

export default function CareersSection() {
  const [role, setRole] = useState<string>(OPEN_ROLES[0].title);
  const [form, setForm] = useState({ name: '', phone: '', portfolio: '', note: '' });
  const [err, setErr] = useState<EnquiryErrors>({});
  const [actionLinks, setActionLinks] = useState<{ mailUrl?: string; waUrl?: string }>({});

  const setField = (k: 'name' | 'phone' | 'portfolio' | 'note') => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const v = e.target.value;
    setForm((prev) => ({ ...prev, [k]: v }));
    setErr((prev) => ({ ...prev, [k]: undefined }));
  };

  const handleAction = (channel: 'mail' | 'whatsapp') => {
    const er = validateCareerApplication({ ...form, role });
    setErr(er);
    if (Object.keys(er).length) return;

    const mailUrl = buildCareerMailtoUrl({ ...form, role });
    const waUrl = buildWhatsAppUrl(formatCareerWhatsApp({ ...form, role }));
    setActionLinks({ mailUrl, waUrl });

    if (channel === 'mail') {
      window.location.href = mailUrl;
    } else {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <section id="careers" className={styles.section} aria-label="Careers and open roles">
      <div className={styles.inner}>
        <Reveal className={styles.head}>
          <span className="eyebrow eyebrow-rule">Careers — Open positions</span>
          <h2 className="h2">Build thoughtful spaces with us.</h2>
          <p className={styles.lede}>
            We are always looking for detail-driven architects, interior designers, visualizers and site engineers at our CIT Nagar studio. Select a role to apply via email or WhatsApp.
          </p>
        </Reveal>

        <div className={styles.layout}>
          <div className={styles.roles} role="radiogroup" aria-label="Open studio roles">
            {OPEN_ROLES.map((r) => {
              const active = role === r.title;
              return (
                <div
                  key={r.id}
                  className={styles.roleCard}
                  data-on={active || undefined}
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={active}
                    className={styles.roleSelect}
                    onClick={() => {
                      setRole(r.title);
                      setErr((prev) => ({ ...prev, role: undefined }));
                    }}
                  >
                    <div className={styles.roleMeta}>
                      <span className="eyebrow">{r.location} · {r.type}</span>
                      <span className={styles.exp}>{r.experience}</span>
                    </div>
                    <strong className={styles.roleTitle}>{r.title}</strong>
                    <p className={styles.roleDesc}>{r.summary}</p>
                  </button>
                  <div className={styles.directLinks}>
                    <a
                      href={buildCareerMailtoUrl({ role: r.title })}
                      className={styles.directLink}
                    >
                      Mail portfolio ↗
                    </a>
                    <a
                      href={buildWhatsAppUrl(`Hello Design Infinity studio, I would like to apply for ${r.title}.`)}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.directLink}
                    >
                      WhatsApp ↗
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          <Reveal delay={120} className={styles.applyBox}>
            <span className="eyebrow">Apply now — {role}</span>
            <h3 className={styles.applyTitle}>Send your portfolio or resume directly.</h3>

            <div className={styles.form}>
              <div className={styles.row}>
                <label className={styles.field}>
                  <span className="eyebrow">Your name *</span>
                  <input
                    value={form.name}
                    onChange={setField('name')}
                    placeholder="Full name"
                    autoComplete="name"
                    aria-invalid={!!err.name}
                  />
                  {err.name && <span className={styles.err} role="alert">{err.name}</span>}
                </label>

                <label className={styles.field}>
                  <span className="eyebrow">Mobile number *</span>
                  <input
                    value={form.phone}
                    onChange={setField('phone')}
                    placeholder="+91 99999 99999"
                    inputMode="tel"
                    autoComplete="tel"
                    aria-invalid={!!err.phone}
                  />
                  {err.phone && <span className={styles.err} role="alert">{err.phone}</span>}
                </label>
              </div>

              <label className={styles.field}>
                <span className="eyebrow">Portfolio or LinkedIn link</span>
                <input
                  value={form.portfolio}
                  onChange={setField('portfolio')}
                  placeholder="https://behance.net/... or Google Drive PDF link"
                  type="url"
                />
              </label>

              <label className={styles.field}>
                <span className="eyebrow">Experience & note *</span>
                <textarea
                  value={form.note}
                  onChange={setField('note')}
                  rows={3}
                  placeholder="Current location, tools (AutoCAD/Enscape/3ds Max) & years of experience"
                  aria-invalid={!!err.note}
                />
                {err.note && <span className={styles.err} role="alert">{err.note}</span>}
              </label>

              <div className={styles.actions}>
                <button
                  type="button"
                  className="btn btn-solid"
                  onClick={() => handleAction('mail')}
                >
                  Apply via Email <span>↗</span>
                </button>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => handleAction('whatsapp')}
                >
                  Send via WhatsApp <span>↗</span>
                </button>
              </div>

              {(actionLinks.mailUrl || actionLinks.waUrl) && (
                <p className={styles.ready}>
                  Ready to send to <b>{SITE.email}</b> —{' '}
                  {actionLinks.mailUrl && <a href={actionLinks.mailUrl}>open email client ↗</a>}
                  {actionLinks.mailUrl && actionLinks.waUrl && ' · '}
                  {actionLinks.waUrl && (
                    <a href={actionLinks.waUrl} target="_blank" rel="noreferrer">open WhatsApp ↗</a>
                  )}
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
