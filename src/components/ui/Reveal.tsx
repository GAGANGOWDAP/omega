'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Progressive-enhancement viewport reveal wrapper.
 * Renders visibly during SSR and for users with prefers-reduced-motion,
 * only arming a subtle translate/opacity glide when below the fold on mount.
 */
export function Reveal({ children, className = '', delayMs = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<'idle' | 'armed' | 'visible'>('idle');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setState('visible');
      return;
    }

    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.94) {
      setState('visible');
      return;
    }

    setState('armed');

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setState('visible');
            observer.disconnect();
          }
        }
      },
      { threshold: 0.06, rootMargin: '0px 0px -32px 0px' }
    );

    observer.observe(el);

    const onScroll = () => {
      const currentRect = el.getBoundingClientRect();
      if (currentRect.top < window.innerHeight * 0.96) {
        setState('visible');
        observer.disconnect();
        window.removeEventListener('scroll', onScroll);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Safety fallback ensures content never remains armed if scrolled abruptly
    const timerId = window.setTimeout(() => setState('visible'), 1200);

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timerId);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-reveal={state === 'idle' ? undefined : state}
      className={className}
      style={delayMs > 0 && state === 'visible' ? { transitionDelay: `${delayMs}ms` } : undefined}
    >
      {children}
    </div>
  );
}
