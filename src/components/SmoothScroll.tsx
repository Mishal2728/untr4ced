import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import { useLocation } from 'wouter';

/**
 * Enables Lenis smooth scrolling across the site while respecting
 * reduced-motion preferences and resetting scroll on route changes.
 */
let activeLenis: Lenis | null = null;
/** Current Lenis instance (null when smooth scrolling is disabled). */
export const getLenis = () => activeLenis;

export function SmoothScroll() {
  const [location] = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const first = useRef(true);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 1,
      anchors: true,
      allowNestedScroll: true,
      stopInertiaOnNavigate: true,
    });
    lenisRef.current = lenis;
    activeLenis = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
      if (activeLenis === lenis) activeLenis = null;
    };
  }, []);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (!window.location.hash) {
      lenisRef.current?.scrollTo(0, { immediate: true });
    }
  }, [location]);

  return null;
}
