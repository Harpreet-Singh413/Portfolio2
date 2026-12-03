import React, { useEffect, useRef } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { Container } from '../ui/Container';
import { Reveal } from '../motion/Reveal';
import { MaskLines } from '../motion/MaskLines';

export const Hero: React.FC = () => {
  const nameRef = useRef<HTMLDivElement>(null);
  const planetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, 900);
        if (nameRef.current) nameRef.current.style.transform = `translate3d(0, ${y * 0.1}px, 0)`;
        if (planetRef.current) planetRef.current.style.transform = `translate3d(0, ${y * 0.06}px, 0) scale(1.06)`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); cancelAnimationFrame(raf); };
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-[calc(100vh-4rem)] flex flex-col justify-center overflow-hidden bg-dossier-bg"
    >
      {/* Golden Planet Cosmic Backdrop */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <div
          ref={planetRef}
          className="absolute inset-0 will-change-transform scale-[1.06]"
        >
          <img
            src={siteConfig.heroBackground}
            alt=""
            loading="eager"
            className="w-full h-full object-cover object-[50%_42%] opacity-90"
          />
        </div>

        {/* Seamless top & bottom edge melt into obsidian theme */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(12,11,10,0.88) 0%, rgba(12,11,10,0.18) 22%, rgba(12,11,10,0.12) 62%, rgba(12,11,10,0.82) 86%, #0c0b0a 100%)',
          }}
        />

        {/* Radial vignette so sides & corners blend cleanly and mask edges */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 76% 70% at 50% 44%, transparent 26%, rgba(12,11,10,0.62) 72%, #0c0b0a 100%)',
          }}
        />

        {/* Subtle center contrast scrim behind hero typography */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 40% at 50% 47%, rgba(12,11,10,0.64) 0%, rgba(12,11,10,0.28) 58%, transparent 100%)',
          }}
        />
      </div>

      {/* Centered Planetary Hero Composition */}
      <Container className="relative z-10 flex-1 flex flex-col items-center justify-center text-center py-16 sm:py-20">
        <Reveal direction="down" duration={600}>
          <div className="inline-flex items-center gap-2.5 rounded-full border border-dossier-border/90 bg-dossier-bg/65 px-4 py-1.5 font-mono text-xs tracking-wider text-dossier-secondary backdrop-blur-md shadow-[0_0_24px_rgba(12,11,10,0.6)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-dossier-accent opacity-60" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-dossier-accent" />
            </span>
            Open to Opportunities
          </div>
        </Reveal>

        <div ref={nameRef} className="mt-7 will-change-transform">
          <MaskLines delay={100} duration={1000} className="px-10 py-6 -mx-10 -my-6">
            <h1
              className="font-serif text-[clamp(3.6rem,11vw,7.75rem)] leading-[0.94] tracking-tight text-dossier-primary"
              style={{ textShadow: '0 2px 28px rgba(12, 11, 10, 0.8)' }}
            >
              Harpreet <span className="italic text-dossier-accent">Singh</span>
            </h1>
          </MaskLines>
        </div>

        <Reveal direction="up" delay={320} duration={800}>
          <p
            className="mt-4 font-mono text-xs sm:text-sm md:text-base uppercase tracking-[0.22em] text-dossier-primary"
            style={{ textShadow: '0 2px 14px rgba(12, 11, 10, 0.9)' }}
          >
            {siteConfig.role} · {siteConfig.discipline}
          </p>
        </Reveal>

        <Reveal direction="up" delay={460} duration={850}>
          <p
            className="mt-4 max-w-xl mx-auto text-base sm:text-lg text-dossier-primary/85 leading-relaxed"
            style={{ textShadow: '0 2px 16px rgba(12, 11, 10, 0.95)' }}
          >
            Software engineer who builds <span className="text-dossier-primary font-medium">backend systems</span> in Java and Spring Boot, then gives them a clean React front end.
          </p>
        </Reveal>

        <Reveal direction="up" delay={600} duration={900}>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-dossier-accent pl-6 pr-2 py-2 text-sm font-medium text-dossier-bg shadow-[0_0_32px_rgba(233,164,95,0.38)] transition-all duration-300 hover:bg-dossier-primary hover:shadow-[0_0_40px_rgba(243,238,230,0.35)]"
            >
              <span>See my work</span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-dossier-bg text-dossier-primary transition-transform duration-300 group-hover:scale-105 group-hover:rotate-12">
                <ArrowUpRight className="w-4 h-4" />
              </span>
            </a>

            <a
              href={siteConfig.resume.path}
              download={siteConfig.resume.downloadName}
              className="group inline-flex items-center gap-2 rounded-full border border-dossier-primary/25 bg-dossier-bg/75 backdrop-blur-md px-6 py-3 text-sm text-dossier-primary transition-all duration-300 hover:border-dossier-accent hover:text-dossier-accent"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </Reveal>

        <Reveal direction="none" delay={750} duration={700}>
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="mt-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-dossier-border/80 bg-dossier-bg/50 text-dossier-secondary backdrop-blur-sm transition-colors hover:border-dossier-accent hover:text-dossier-accent"
          >
            <ChevronDown className="w-4 h-4" />
          </a>
        </Reveal>
      </Container>
    </section>
  );
};
