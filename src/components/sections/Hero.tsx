import React, { useEffect, useRef } from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { Container } from '../ui/Container';
import { Reveal } from '../motion/Reveal';
import { MaskLines } from '../motion/MaskLines';

const STATS = [
  { k: '8.9', v: 'CGPA, BCA' },
  { k: '02', v: 'Full-stack projects shipped' },
  { k: 'Tata Steel', v: 'Full-stack intern' },
];

export const Hero: React.FC = () => {
  const nameRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        if (nameRef.current) nameRef.current.style.transform = `translate3d(0, ${y * 0.12}px, 0)`;
        if (photoRef.current) photoRef.current.style.transform = `translate3d(0, ${y * -0.06}px, 0)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section id="hero" className="relative pt-14 sm:pt-20 pb-16 md:pb-24 overflow-hidden">
      <Container className="relative z-10">
        <Reveal direction="down" duration={600}>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-dossier-border bg-dossier-surface/60 px-4 py-1.5 text-xs text-dossier-secondary backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-dossier-accent opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-dossier-accent" />
            </span>
            Open to internships · Jamshedpur, India
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-end">
          <div className="lg:col-span-8">
            <div ref={nameRef} className="will-change-transform">
              <MaskLines delay={100} duration={1000} className="pb-2 -mb-2">
                <h1 className="font-serif text-[clamp(4.2rem,14vw,12rem)] leading-[0.92] tracking-tight text-dossier-primary">
                  Harpreet
                </h1>
              </MaskLines>
              <MaskLines delay={260} duration={1000} className="pb-4 -mb-4">
                <div className="font-serif italic text-[clamp(4.2rem,14vw,12rem)] leading-[0.98] tracking-tight text-dossier-accent pl-[0.6em] pb-3">
                  Singh
                </div>
              </MaskLines>
            </div>

            <Reveal direction="up" delay={600} duration={900}>
              <p className="mt-10 max-w-xl text-lg sm:text-xl text-dossier-secondary leading-relaxed">
                Software engineer who builds <span className="text-dossier-primary">backend systems</span> in Java and Spring Boot, then gives them a clean React front end.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-dossier-primary px-7 py-3.5 text-sm font-medium text-dossier-bg transition-all duration-300 hover:bg-dossier-accent hover:gap-3">
                  See my work <ArrowDownRight className="w-4 h-4" />
                </a>
                <a href={siteConfig.resume.path} download={siteConfig.resume.downloadName} className="group inline-flex items-center gap-2 rounded-full border border-dossier-border px-7 py-3.5 text-sm text-dossier-primary transition-all duration-300 hover:border-dossier-accent hover:text-dossier-accent">
                  Resume <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-4">
            <Reveal direction="up" delay={400} duration={1100}>
              <div ref={photoRef} className="will-change-transform">
                <div className="group relative mx-auto max-w-sm lg:max-w-none rounded-t-[999px] rounded-b-2xl overflow-hidden border border-dossier-border aspect-[4/5] bg-dossier-surface">
                  <img
                    src={siteConfig.avatar}
                    alt="Harpreet Singh"
                    loading="eager"
                    className="w-full h-full object-cover object-top grayscale sepia-[0.25] contrast-110 transition-all duration-700 group-hover:grayscale-0 group-hover:sepia-0 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dossier-bg/80 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-dossier-primary/90">
                    <span className="font-mono tracking-wider">JAVA · SPRING · AI</span>
                    <span className="font-serif italic text-base text-dossier-accent">est. 2024</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal direction="up" delay={800} duration={900}>
          <dl className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-dossier-border-subtle pt-8">
            {STATS.map((s) => (
              <div key={s.v}>
                <dt className="font-serif text-4xl sm:text-5xl text-dossier-primary">{s.k}</dt>
                <dd className="mt-1 text-sm text-dossier-muted">{s.v}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </Container>
    </section>
  );
};
