import { useEffect, useRef } from 'react';

export function AuroraBackground() {
  const highlightGridRef = useRef<HTMLDivElement | null>(null);
  const glowRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;
    let latestX = -500;
    let latestY = -500;
    let visible = false;

    const applyPosition = () => {
      rafId = 0;
      const opacity = visible ? '1' : '0';

      if (highlightGridRef.current) {
        highlightGridRef.current.style.setProperty('--gx', `${latestX}px`);
        highlightGridRef.current.style.setProperty('--gy', `${latestY}px`);
        highlightGridRef.current.style.opacity = opacity;
      }

      if (glowRef.current) {
        glowRef.current.style.setProperty('--gx', `${latestX}px`);
        glowRef.current.style.setProperty('--gy', `${latestY}px`);
        glowRef.current.style.opacity = opacity;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      latestX = e.clientX;
      latestY = e.clientY;
      visible = true;
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyPosition);
      }
    };

    const handleMouseLeave = () => {
      visible = false;
      if (!rafId) {
        rafId = window.requestAnimationFrame(applyPosition);
      }
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden="true">
      {/* Subtle warm terracotta & sand top glow */}
      <div
        className="absolute inset-x-0 top-0 h-[520px]"
        style={{
          background:
            'radial-gradient(ellipse 75% 60% at 50% -10%, rgba(180, 83, 42, 0.11), rgba(161, 110, 43, 0.05) 55%, transparent 80%)',
        }}
      />

      {/* Cursor-illuminated terracotta grid lines (visible only on hover) */}
      <div
        ref={highlightGridRef}
        className="absolute inset-0 grid-pattern-highlight opacity-0 transition-opacity duration-300"
        style={{
          maskImage:
            'radial-gradient(240px circle at var(--gx, -500px) var(--gy, -500px), #000 0%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(240px circle at var(--gx, -500px) var(--gy, -500px), #000 0%, transparent 100%)',
        }}
      />

      {/* Soft warm cursor sheen */}
      <div
        ref={glowRef}
        className="absolute inset-0 opacity-0 transition-opacity duration-300"
        style={{
          background:
            'radial-gradient(260px circle at var(--gx, -500px) var(--gy, -500px), rgba(180, 83, 42, 0.08), transparent 75%)',
        }}
      />
    </div>
  );
}
