import { useEffect } from 'react';

/**
 * Scroll-reveal, ported from the original site: content is visible by
 * default; only below-the-fold `.reveal` elements are pre-hidden, then
 * revealed on intersection, with a safety net so nothing stays hidden.
 */
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('.reveal:not(.in)'));
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('in'));
      return;
    }
    const vh = window.innerHeight || 800;
    const pending = els.filter((el) => {
      if (el.getBoundingClientRect().top > vh * 0.92) {
        el.classList.add('pre');
        return true;
      }
      el.classList.add('in');
      return false;
    });
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.remove('pre');
            e.target.classList.add('in');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' },
    );
    pending.forEach((el) => io.observe(el));
    const timer = window.setTimeout(() => {
      pending.forEach((el) => {
        el.classList.remove('pre');
        el.classList.add('in');
      });
    }, 4000);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);
}
