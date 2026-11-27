import React from 'react';
import { ArrowDownRight, FileDown, Terminal, Server, ShieldCheck } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { Container } from '../ui/Container';
import { Reveal } from '../motion/Reveal';
import { MaskLines } from '../motion/MaskLines';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative pt-16 sm:pt-24 md:pt-32 pb-20 md:pb-28 border-b border-dossier-border-subtle overflow-hidden"
    >
      {/* Background Subtle Technical Grid Lines */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      <Container>
        {/* Top Dossier System Telemetry */}
        <Reveal direction="down" duration={500}>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 sm:mb-12 border-b border-dossier-border-subtle font-mono text-xs text-dossier-muted">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-dossier-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-dossier-accent"></span>
              </span>
              <span className="text-dossier-secondary tracking-wider font-semibold uppercase">
                STATUS: READY FOR PRODUCTION & INTERNSHIPS
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-6">
              <span>LOC: JAMSHEDPUR, IN</span>
              <span>SYSTEM: 64-BIT LINUX / JVM</span>
              <span className="text-dossier-accent">// DOSSIER ID: HS-2026</span>
            </div>
          </div>
        </Reveal>

        {/* Asymmetric Dossier Identity Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Main Typographic Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-6">
            {/* Role & Core Discipline */}
            <Reveal direction="up" delay={100} duration={500} className="space-y-2">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-dossier-surface border border-dossier-border font-mono text-xs uppercase tracking-widest text-dossier-secondary">
                <Terminal className="w-3.5 h-3.5 text-dossier-accent" />
                <span>{siteConfig.role}</span>
              </div>
              <p className="font-mono text-xs sm:text-sm text-dossier-accent tracking-widest-tech font-semibold">
                {siteConfig.discipline}
              </p>
            </Reveal>

            {/* Oversized Name Statement with Masked Entrance */}
            <div className="space-y-1">
              <MaskLines delay={150} duration={700}>
                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tightest text-dossier-primary uppercase leading-[0.95]">
                  HARPREET
                </h1>
              </MaskLines>
              <MaskLines delay={250} duration={700}>
                <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tightest text-dossier-primary uppercase leading-[0.95]">
                  <span className="text-dossier-primary hover:text-white transition-colors">
                    SINGH
                  </span>
                </div>
              </MaskLines>
            </div>

            {/* Core Value Proposition Statement */}
            <Reveal direction="up" delay={350} duration={600}>
              <p className="text-base sm:text-xl text-dossier-secondary max-w-2xl font-normal leading-relaxed pt-2">
                {siteConfig.tagline}
              </p>
            </Reveal>

            {/* Primary Action Buttons */}
            <Reveal direction="up" delay={450} duration={600}>
              <div className="pt-4 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold bg-dossier-primary text-dossier-bg hover:bg-white active:scale-[0.99] transition-all"
                >
                  <span>VIEW MY WORK</span>
                  <ArrowDownRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <a
                  href={siteConfig.resume.path}
                  download={siteConfig.resume.downloadName}
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs sm:text-sm uppercase tracking-wider font-medium text-dossier-primary bg-dossier-surface hover:bg-dossier-surface-elevated border border-dossier-border hover:border-dossier-accent transition-all"
                >
                  <FileDown className="w-4 h-4 text-dossier-accent transition-transform duration-200 group-hover:-translate-y-0.5" />
                  <span>DOWNLOAD RESUME</span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right Rail: Technical Specifications & Telemetry (4 cols) */}
          <div className="lg:col-span-4 mt-6 lg:mt-0">
            <Reveal direction="left" delay={250} duration={600}>
              <div className="p-6 bg-dossier-surface/70 border border-dossier-border space-y-5 hover:border-dossier-accent/40 transition-colors duration-300">
                <div className="flex items-center justify-between pb-3 border-b border-dossier-border-subtle font-mono text-xs text-dossier-muted">
                  <span className="uppercase tracking-wider">ENGINEERING SPEC</span>
                  <span className="text-dossier-accent">LIVE RECORD</span>
                </div>

                <div className="space-y-4 font-mono text-xs">
                  <div>
                    <span className="text-dossier-muted block uppercase text-[10px] tracking-wider mb-1">
                      CORE SPECIALIZATION
                    </span>
                    <span className="text-dossier-primary font-medium flex items-center gap-2">
                      <Server className="w-3.5 h-3.5 text-dossier-accent" />
                      Backend Systems & RESTful Architectures
                    </span>
                  </div>

                  <div>
                    <span className="text-dossier-muted block uppercase text-[10px] tracking-wider mb-1">
                      PRIMARY RUNTIMES
                    </span>
                    <span className="text-dossier-secondary">
                      Java 17/21 · Spring Boot 3 · PostgreSQL · Node/Vite
                    </span>
                  </div>

                  <div>
                    <span className="text-dossier-muted block uppercase text-[10px] tracking-wider mb-1">
                      SECURITY & AUTH
                    </span>
                    <span className="text-dossier-secondary flex items-center gap-1.5">
                      <ShieldCheck className="w-3.5 h-3.5 text-dossier-accent" />
                      Spring Security, Stateless JWT, OAuth2
                    </span>
                  </div>

                  <div className="pt-2 border-t border-dossier-border-subtle flex items-center justify-between text-[11px]">
                    <span className="text-dossier-muted">LAST SEMESTER CGPA:</span>
                    <span className="text-dossier-primary font-semibold text-dossier-accent">8.9 / 10.0</span>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

        </div>
      </Container>
    </section>
  );
};
