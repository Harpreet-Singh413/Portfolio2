import React, { useEffect, useRef } from 'react';
import Lenis from 'lenis';

/** Grain, cursor spotlight, scroll progress bar and Lenis smooth scrolling. */
export const Ambient: React.FC = () => {
  const spot = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lenis: Lenis | null = null;
    let raf = 0;

    const updateBar = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };

    if (!reduce) {
      lenis = new Lenis({ lerp: 0.09, anchors: true });
      const loop = (t: number) => { lenis!.raf(t); raf = requestAnimationFrame(loop); };
      raf = requestAnimationFrame(loop);
    }

    let tx = window.innerWidth / 2, ty = window.innerHeight / 3, x = tx, y = ty, spotRaf = 0;
    const move = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; };
    const follow = () => {
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      if (spot.current) spot.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
      spotRaf = requestAnimationFrame(follow);
    };
    if (!reduce) { window.addEventListener('pointermove', move, { passive: true }); follow(); }

    window.addEventListener('scroll', updateBar, { passive: true });
    updateBar();

    return () => {
      cancelAnimationFrame(raf); cancelAnimationFrame(spotRaf);
      lenis?.destroy();
      window.removeEventListener('pointermove', move);
      window.removeEventListener('scroll', updateBar);
    };
  }, []);

  return (
    <>
      <div ref={bar} className="fixed top-0 left-0 right-0 h-[2px] origin-left bg-dossier-accent z-[70] scale-x-0" />
      <div
        ref={spot}
        aria-hidden
        className="hidden md:block fixed top-0 left-0 w-[600px] h-[600px] rounded-full pointer-events-none z-30 mix-blend-screen"
        style={{ background: 'radial-gradient(circle, rgba(233,164,95,0.10) 0%, transparent 65%)' }}
      />
      <div aria-hidden className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 -left-40 w-[620px] h-[620px] rounded-full blur-3xl opacity-40" style={{ background: 'radial-gradient(circle, rgba(233,164,95,0.16), transparent 70%)' }} />
        <div className="absolute bottom-0 -right-40 w-[560px] h-[560px] rounded-full blur-3xl opacity-30" style={{ background: 'radial-gradient(circle, rgba(120,90,160,0.18), transparent 70%)' }} />
      </div>
      <div aria-hidden className="grain" />
    </>
  );
};
