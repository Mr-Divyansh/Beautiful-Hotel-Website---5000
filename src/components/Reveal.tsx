import { useEffect, useRef, useState, type ReactNode } from 'react';

interface RevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  variant?: 'up' | 'image';
}

export function Reveal({
  children,
  className = '',
  delayMs = 0,
  variant = 'up',
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || !('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    // Immediate check so elements already in or above the viewport never stay hidden
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 1.05) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(el);

    // Safety fallback so content never remains invisible after rapid scrolling or jumps
    const fallbackTimer = window.setTimeout(() => {
      const currentRect = el.getBoundingClientRect();
      if (currentRect.top < window.innerHeight * 1.2) {
        setVisible(true);
        observer.unobserve(el);
      }
    }, 650);

    return () => {
      window.clearTimeout(fallbackTimer);
      observer.disconnect();
    };
  }, [visible]);

  const baseClass = variant === 'image' ? 'image-reveal' : 'reveal-item';

  return (
    <div
      ref={ref}
      className={`${baseClass} ${visible ? 'is-visible' : ''} ${className}`}
      style={!visible && delayMs > 0 ? { transitionDelay: `${Math.min(delayMs, 180)}ms` } : undefined}
    >
      {children}
    </div>
  );
}
