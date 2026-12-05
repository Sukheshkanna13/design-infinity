'use client';
import { useRef, useState } from 'react';
import TLink from '@/components/site/TLink';
import { useSite } from '@/components/site/SiteProvider';
import { RoomScene, PALETTES } from './roomScene';
import { OPEN_ROLES, PROJECT_TYPES_FOR_FORM } from '@/data/site';
import {
  buildCareerMailtoUrl,
  buildWhatsAppUrl,
  formatCareerWhatsApp,
  formatWhatsAppEnquiry,
  validateCareerApplication,
  validateEnquiry,
  type EnquiryErrors,
} from '@/lib/enquiry';
import { useFrame, useViewport } from '@/lib/hooks';
import { clamp, easeInOut, mixHex } from '@/lib/motion';
import { scrollToY } from '@/lib/scroll';
import styles from './RoomCta.module.css';

const STAGES = [
  { label: 'Brief', title: 'Share your layout.', sub: 'Begin with a floor plan, a bare shell or an empty plot — one studio carries your project from concept to site.' },
  { label: 'Scale', title: 'Settled in 3D first.', sub: 'Proportion, storage clearances and circulation lines are locked in full scale before work begins on site.' },
  { label: 'Palette', title: 'Choose your mood.', sub: 'Switch timber, upholstery and stone palettes below to test what fits your home.' },
  { label: 'Site', title: 'Built across 4 cities.', sub: 'Dedicated working drawings, curated sourcing and site supervision across Chennai, Bangalore, Hosur and Pondicherry.' },
  { label: 'Connect', title: 'Book via WhatsApp.', sub: 'Send your brief and chosen palette straight to our design desk.' },
];

/**
 * Closing 3D-room configurator & dual Project / Careers WhatsApp + Mail CTA.
 */
export default function RoomCta({ variant = 'home' }: { variant?: 'home' | 'contact' }) {
  const { reduced } = useSite();
  const { w: vw, h: vh } = useViewport();
  const root = useRef<HTMLElement>(null);
  const sm = useRef({ p: 0, mx: 0, my: 0, tmx: 0, tmy: 0, vis: false });
  const [s, setS] = useState({ p: 0, mx: 0, my: 0, vis: false });
  const [pal, setPal] = useState(0);

  const [intent, setIntent] = useState<'project' | 'career'>('project');
  const allowCareers = variant === 'contact';
  const activeIntent = allowCareers ? intent : 'project';
  const [form, setForm] = useState({ name: '', phone: '', type: 'Apartment', role: OPEN_ROLES[0].title, msg: '' });
  const [err, setErr] = useState<EnquiryErrors>({});
  const [links, setLinks] = useState<{ waUrl?: string; mailUrl?: string }>({});

  const narrow = vw < 760;

  useFrame(() => {
    const el = root.current;
    if (!el) return;
    const r = el.getBoundingClientRect(), H = innerHeight;
    const vis = r.top < H * 1.6 && r.bottom > -H * 0.6;
    const m = sm.current;
    if (vis !== m.vis) { m.vis = vis; setS((v) => ({ ...v, vis })); }
    if (!vis) return;
    const raw = clamp(-r.top / Math.max(1, r.height - H));
    m.p += reduced ? raw - m.p : (raw - m.p) * 0.075;
    const k = reduced ? 1 : 0.06;
    m.mx += (m.tmx - m.mx) * k;
    m.my += (m.tmy - m.my) * k;
    setS((v) => (Math.abs(m.p - v.p) > 0.0006 || Math.abs(m.mx - v.mx) > 0.002 || Math.abs(m.my - v.my) > 0.002 ? { ...v, p: m.p, mx: m.mx, my: m.my } : v));
  });

  const p = s.p;
  const stage = Math.min(4, Math.floor(p * 5 + 1e-4));
  const t4 = easeInOut(clamp((p - 0.6) / 0.15));
  const stageMaxH = stage === 4 && narrow ? Math.min(vh * 0.19, 160) : Math.min(vh * 0.29, 250);
  const stW = narrow ? vw - 36 : vw * 0.64, stH = narrow ? stageMaxH : vh - 150;
  const sc = Math.max(0.25, Math.min(stW / 960, stH / 650));

  const jump = (i: number) => {
    const el = root.current;
    if (!el) return;
    const b = el.getBoundingClientRect();
    scrollToY(scrollY + b.top + (b.height - innerHeight) * (i * 0.2 + 0.1));
  };

  const setField = (k: 'name' | 'phone' | 'msg') => (e: React.ChangeEvent<HTMLInputElement>) => {
    const v = e.target.value;
    setForm((prev) => ({ ...prev, [k]: v }));
    setErr((prev) => ({ ...prev, [k]: undefined, note: undefined }));
    if (links.waUrl || links.mailUrl) setLinks({});
  };

  const handleAction = (channel: 'whatsapp' | 'mail') => {
    if (activeIntent === 'career') {
      const er = validateCareerApplication({ name: form.name, phone: form.phone, role: form.role, note: form.msg });
      setErr(er);
      if (Object.keys(er).length) return;
      const waUrl = buildWhatsAppUrl(formatCareerWhatsApp({ name: form.name, phone: form.phone, role: form.role, note: form.msg }));
      const mailUrl = buildCareerMailtoUrl({ name: form.name, phone: form.phone, role: form.role, note: form.msg });
      setLinks({ waUrl, mailUrl });
      if (channel === 'mail') window.location.href = mailUrl;
      else window.open(waUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    const er = validateEnquiry(
      { name: form.name, phone: form.phone, type: form.type, msg: form.msg },
      { requireType: true, requireMsg: true, minMsgLength: 6 },
    );
    setErr(er);
    if (Object.keys(er).length) return;

    const url = buildWhatsAppUrl(formatWhatsAppEnquiry({
      name: form.name,
      phone: form.phone,
      type: form.type,
      palette: PALETTES[pal].name,
      msg: form.msg,
    }));
    setLinks({ waUrl: url });
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section ref={root} className={styles.cta} aria-label="Start your project">
      <div
        className={styles.sticky}
        data-compact={stage === 4 || undefined}
        style={{ backgroundColor: mixHex('#0A0A0B', '#15110C', t4) }}
        onMouseMove={(e) => {
          if (narrow) return;
          sm.current.tmx = e.clientX / innerWidth - 0.5;
          sm.current.tmy = e.clientY / innerHeight - 0.5;
        }}
      >
        <div className={styles.glow} style={{ opacity: t4 }} />
        <span className={`eyebrow eyebrow-rule ${styles.kicker}`}>Start your project</span>

        <div className={styles.stage} aria-hidden>
          {s.vis && <RoomScene p={p} pal={PALETTES[pal]} sc={sc} mx={s.mx} my={s.my} />}
        </div>

        <div className={styles.copy}>
          <div className={styles.stages}>
            {STAGES.map((st, i) => (
              <div key={st.label} className={styles.stageText} data-state={i === stage ? 'on' : i < stage ? 'past' : 'next'} aria-hidden={i !== stage}>
                <span className="eyebrow">0{i + 1} — {st.label}</span>
                <h2>{i === 4 && activeIntent === 'career' ? 'Join Design Infinity.' : i === 4 && variant === 'contact' ? 'Quick WhatsApp note.' : st.title}</h2>
                <p>{i === 4 && activeIntent === 'career' ? 'Send your role application directly to our hiring email or studio WhatsApp.' : i === 4 && variant === 'contact' ? 'Type a short message below to jump straight to WhatsApp, or return to the full form above.' : st.sub}</p>
              </div>
            ))}
          </div>

          {stage === 2 && (
            <div className={styles.chips}>
              {PALETTES.map((x, i) => (
                <button key={x.name} type="button" className={styles.chip} data-on={pal === i || undefined} onClick={() => setPal(i)}>
                  <span className={styles.swatches}>
                    <span style={{ background: x.wall }} />
                    <span style={{ background: x.sofa }} />
                    <span style={{ background: x.chair }} />
                  </span>
                  {x.name}
                </button>
              ))}
            </div>
          )}

          {stage === 4 && (
            <form
              className={styles.quickForm}
              onSubmit={(e) => { e.preventDefault(); handleAction('whatsapp'); }}
              noValidate
            >
              {allowCareers && (
                <div className={styles.intentSwitch} role="tablist" aria-label="Enquiry or Career">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeIntent === 'project'}
                    data-on={activeIntent === 'project' || undefined}
                    onClick={() => { setIntent('project'); setErr({}); setLinks({}); }}
                  >
                    Project brief
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={activeIntent === 'career'}
                    data-on={activeIntent === 'career' || undefined}
                    onClick={() => { setIntent('career'); setErr({}); setLinks({}); }}
                  >
                    Careers & roles
                  </button>
                </div>
              )}

              <div className={styles.quickRow}>
                <label className={styles.quickField}>
                  <input
                    value={form.name}
                    onChange={setField('name')}
                    placeholder="Your name *"
                    autoComplete="name"
                    aria-label="Your name"
                    aria-required="true"
                    aria-invalid={!!err.name}
                  />
                  {err.name && <span className={styles.quickErr} role="alert">{err.name}</span>}
                </label>
                <label className={styles.quickField}>
                  <input
                    value={form.phone}
                    onChange={setField('phone')}
                    placeholder="+91 99999 99999 *"
                    inputMode="tel"
                    autoComplete="tel"
                    aria-label="Mobile number"
                    aria-required="true"
                    aria-invalid={!!err.phone}
                  />
                  {err.phone && <span className={styles.quickErr} role="alert">{err.phone}</span>}
                </label>
              </div>

              {activeIntent === 'project' ? (
                <div className={styles.typePills} role="group" aria-label="Project type">
                  {PROJECT_TYPES_FOR_FORM.map((t) => (
                    <button
                      key={t}
                      type="button"
                      data-on={form.type === t || undefined}
                      aria-pressed={form.type === t}
                      onClick={() => {
                        setForm((prev) => ({ ...prev, type: t }));
                        setErr((prev) => ({ ...prev, type: undefined }));
                      }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              ) : (
                <div className={styles.typePills} role="group" aria-label="Open role">
                  {OPEN_ROLES.map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      data-on={form.role === r.title || undefined}
                      aria-pressed={form.role === r.title}
                      onClick={() => {
                        setForm((prev) => ({ ...prev, role: r.title }));
                        setErr((prev) => ({ ...prev, role: undefined }));
                      }}
                    >
                      {r.title.replace(' & Spatial Designer', '')}
                    </button>
                  ))}
                </div>
              )}
              {(err.type || err.role) && <span className={styles.quickErr} role="alert">{err.type || err.role}</span>}

              <label className={styles.quickField}>
                <input
                  value={form.msg}
                  onChange={setField('msg')}
                  placeholder={activeIntent === 'career' ? `Portfolio link & experience (${form.role}) *` : `Message for WhatsApp (${PALETTES[pal].name}) *`}
                  aria-label={activeIntent === 'career' ? 'Portfolio link and experience' : 'Message for WhatsApp'}
                  aria-required="true"
                  aria-invalid={!!(err.msg || err.note)}
                />
                {(err.msg || err.note) && <span className={styles.quickErr} role="alert">{err.msg || err.note}</span>}
              </label>

              <div className={styles.actions}>
                <button type="submit" className="btn btn-solid">
                  Send via WhatsApp <span>↗</span>
                </button>
                {activeIntent === 'career' ? (
                  <button type="button" className="btn btn-ghost" onClick={() => handleAction('mail')}>
                    Apply via Email <span>↗</span>
                  </button>
                ) : variant === 'contact' ? (
                  <button type="button" className="btn btn-ghost" onClick={() => scrollToY(0)}>
                    Full form <span>↑</span>
                  </button>
                ) : (
                  <TLink href={`/contact?palette=${encodeURIComponent(PALETTES[pal].name)}`} className="btn btn-ghost">
                    Full brief <span>→</span>
                  </TLink>
                )}
              </div>

              {(links.waUrl || links.mailUrl) && (
                <p className={styles.waReady}>
                  Message loaded —{' '}
                  {links.waUrl && <a href={links.waUrl} target="_blank" rel="noreferrer">open WhatsApp ↗</a>}
                  {links.waUrl && links.mailUrl && ' · '}
                  {links.mailUrl && <a href={links.mailUrl}>open email ↗</a>}
                </p>
              )}
            </form>
          )}
        </div>

        <div className={styles.rail}>
          {STAGES.map((st, i) => (
            <button key={st.label} type="button" data-on={i === stage || undefined} onClick={() => jump(i)}>
              <span className={styles.railLine}><span style={{ width: `${clamp(p * 5 - i) * 100}%` }} /></span>
              <span className={styles.railLabel}>{st.label}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
