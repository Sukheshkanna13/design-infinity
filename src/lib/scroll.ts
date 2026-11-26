export function scrollToY(y: number, immediate = false) {
  if (typeof window === 'undefined') return;
  const lenis = window.__lenis;
  if (lenis) lenis.scrollTo(y, { immediate });
  else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' });
}
