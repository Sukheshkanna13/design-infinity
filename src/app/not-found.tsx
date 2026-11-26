import TLink from '@/components/site/TLink';

export default function NotFound() {
  return (
    <section style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 28, padding: '160px var(--gutter) 80px' }}>
      <span className="eyebrow">404</span>
      <h1 className="display">This room doesn’t exist.</h1>
      <TLink href="/" className="btn btn-ghost" style={{ alignSelf: 'flex-start' }}>Back to the portfolio <span>→</span></TLink>
    </section>
  );
}
