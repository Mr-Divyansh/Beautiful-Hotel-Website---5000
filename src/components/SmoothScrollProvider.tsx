import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type ReactNode,
} from 'react';
import Lenis from 'lenis';

interface SmoothScrollContextValue {
  scrollToTarget: (target: string | HTMLElement, extraOffset?: number) => void;
  pauseScroll: () => void;
  resumeScroll: () => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollToTarget: () => {},
  pauseScroll: () => {},
  resumeScroll: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

function getHeaderOffset() {
  if (typeof window === 'undefined') return -80;
  return window.innerWidth >= 1024 ? -80 : -64;
}

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  const lockCountRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 0.95,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.95,
      syncTouch: false,
      touchMultiplier: 1.0,
      autoRaf: false,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    // Handle direct hash URL visits cleanly below sticky navbar
    const initialHash = window.location.hash;
    let hashTimer: number | undefined;
    if (initialHash && initialHash.length > 1) {
      const targetEl = document.getElementById(initialHash.slice(1));
      if (targetEl) {
        hashTimer = window.setTimeout(() => {
          lenis.scrollTo(targetEl, {
            offset: getHeaderOffset(),
            duration: 0.75,
          });
        }, 80);
      }
    }

    return () => {
      if (hashTimer !== undefined) window.clearTimeout(hashTimer);
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToTarget = useCallback(
    (target: string | HTMLElement, extraOffset = 0) => {
      const el =
        typeof target === 'string'
          ? document.getElementById(target.replace(/^#/, ''))
          : target;
      if (!el) return;

      const offset = getHeaderOffset() + extraOffset;
      const lenis = lenisRef.current;

      if (lenis) {
        lenis.scrollTo(el, {
          offset,
          duration: 0.9,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        });
      } else {
        const y = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top: Math.max(0, y), behavior: 'auto' });
      }
    },
    []
  );

  const pauseScroll = useCallback(() => {
    lockCountRef.current += 1;
    lenisRef.current?.stop();
  }, []);

  const resumeScroll = useCallback(() => {
    lockCountRef.current = Math.max(0, lockCountRef.current - 1);
    if (lockCountRef.current === 0) {
      lenisRef.current?.start();
    }
  }, []);

  return (
    <SmoothScrollContext.Provider
      value={{ scrollToTarget, pauseScroll, resumeScroll }}
    >
      {children}
    </SmoothScrollContext.Provider>
  );
}
