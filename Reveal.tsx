import {type ReactNode, useEffect, useRef, useState} from 'react';

interface RevealProps {
  children: ReactNode;
  delayMs?: number;
  from?: 'up' | 'left' | 'right';
  className?: string;
}

/**
 * Revelação discreta baseada apenas em transform e opacity.
 * Respeita automaticamente `prefers-reduced-motion`.
 */
export function Reveal({children, delayMs = 0, from = 'up', className = ''}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setVisible(true);
      return;
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // reaparece ao rolar para cima ou para baixo
        entries.forEach((entry) => setVisible(entry.isIntersecting));
      },
      {threshold: 0.05, rootMargin: '0px 0px -40px 0px'},
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: visible ? `${delayMs}ms` : '0ms',
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`transition-all duration-700 will-change-[transform,opacity] ${
        visible ? 'opacity-100 translate-x-0 translate-y-0' : from === 'left' ? 'opacity-0 -translate-x-24' : from === 'right' ? 'opacity-0 translate-x-24' : 'opacity-0 translate-y-5'
      } ${className}`}
    >
      {children}
    </div>
  );
}
