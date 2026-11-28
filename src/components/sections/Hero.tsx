import React from 'react';
import { ArrowDownRight, FileDown, Terminal, Server, ShieldCheck, Cpu } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { Container } from '../ui/Container';
import { Reveal } from '../motion/Reveal';
import { MaskLines } from '../motion/MaskLines';
import { WireframeOrb } from '../ui/WireframeOrb';

export const Hero: React.FC = () => {
  return (
    <section
      id="hero"
      className="relative pt-12 sm:pt-16 md:pt-20 pb-16 md:pb-24 border-b border-dossier-border-subtle overflow-hidden"
    >
      {/* Giant Cyber Backdrop Typographic Watermark (Image 1 style) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full text-center pointer-events-none select-none z-0 overflow-hidden">
        <div className="text-[13vw] sm:text-[14vw] font-black tracking-tightest leading-none uppercase text-transparent bg-clip-text bg-gradient-to-b from-white/[0.06] via-white/[0.02] to-transparent whitespace-nowrap">
          HARPREET SINGH
        </div>
      </div>

      {/* Background Subtle Technical Grid Lines */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-0"
        style={{
          backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '48px 48px'
        }}
      />

      <Container className="relative z-10">
        {/* Top Dossier System Telemetry */}
        <Reveal direction="down" duration={500}>
          <div className="flex flex-wrap items-center justify-between gap-4 pb-4 sm:pb-5 mb-6 sm:mb-8 border-b border-dossier-border-subtle font-mono text-xs text-dossier-muted">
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
              <span>LOC: 22.8046° N, 86.2029° E · JAMSHEDPUR</span>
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
              <div className="inline-flex items-center gap-2 px-2.5 py-1 bg-dossier-surface border border-dossier-border font-mono text-xs uppercase tracking-widest text-dossier-secondary shadow-sm">
                <Terminal className="w-3.5 h-3.5 text-dossier-accent" />
                <span>{siteConfig.role}</span>
              </div>
              <p className="font-mono text-xs sm:text-sm text-dossier-accent tracking-widest-tech font-semibold">
                {siteConfig.discipline}
              </p>
            </Reveal>

            {/* Oversized Name Statement with Masked Entrance & Chrome Gradient */}
            <div className="space-y-1">
              <MaskLines delay={150} duration={700}>
                <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tightest uppercase leading-[0.95] text-transparent bg-clip-text bg-gradient-to-r from-white via-white/95 to-white/80">
                  HARPREET
                </h1>
              </MaskLines>
              <MaskLines delay={250} duration={700}>
                <div className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tightest uppercase leading-[0.95]">
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/90 to-dossier-accent hover:to-white transition-all duration-300">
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
                  className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs sm:text-sm uppercase tracking-wider font-semibold bg-dossier-primary text-dossier-bg hover:bg-white active:scale-[0.99] transition-all shadow-lg shadow-black/50"
                >
                  <span>VIEW SYSTEM ARCHIVES</span>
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

          {/* Right Rail: Subject Portrait & Technical Telemetry (4 cols) */}
          <div className="lg:col-span-4 mt-8 lg:mt-0 space-y-4">
            <Reveal direction="left" delay={200} duration={600}>
              {/* Subject Portrait Dossier Card */}
              <div className="group border border-dossier-border bg-dossier-surface hover:border-dossier-accent/50 transition-colors duration-300 overflow-hidden shadow-xl shadow-black/60">
                {/* Dossier Card Header */}
                <div className="flex items-center justify-between px-4 py-2.5 bg-dossier-surface-elevated/40 border-b border-dossier-border-subtle font-mono text-[11px] text-dossier-muted">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-dossier-accent animate-pulse" />
                    <span className="tracking-wider uppercase text-dossier-secondary font-medium">
                      SUBJECT // ID-2026
                    </span>
                  </div>
                  <span className="text-dossier-accent text-[10px] tracking-widest uppercase">
                    ACTIVE RECORD
                  </span>
                </div>

                {/* Framed Image Container */}
                <div className="relative aspect-[4/3.9] overflow-hidden bg-dossier-bg">
                  {/* Technical Crosshairs */}
                  <span className="absolute top-2 left-2 font-mono text-xs text-dossier-accent/70 z-10 select-none leading-none">+</span>
                  <span className="absolute top-2 right-2 font-mono text-xs text-dossier-accent/70 z-10 select-none leading-none">+</span>
                  <span className="absolute bottom-2 left-2 font-mono text-xs text-dossier-accent/70 z-10 select-none leading-none">+</span>
                  <span className="absolute bottom-2 right-2 font-mono text-xs text-dossier-accent/70 z-10 select-none leading-none">+</span>

                  {/* Corner Accent Hairlines */}
                  <div className="absolute inset-2 pointer-events-none border border-white/[0.04] z-10 transition-colors group-hover:border-dossier-accent/30" />

                  <img
                    src={siteConfig.avatar}
                    alt="Harpreet Singh - Software Engineer"
                    className="w-full h-full object-cover object-top filter grayscale contrast-105 group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500 ease-out"
                    loading="eager"
                  />

                  {/* Bottom High-Contrast Vignette & Metadata Label */}
                  <div className="absolute inset-x-0 bottom-0 p-3 pt-8 bg-gradient-to-t from-dossier-bg via-dossier-bg/85 to-transparent flex items-end justify-between z-10">
                    <div>
                      <div className="font-mono text-xs font-bold text-white tracking-wider uppercase drop-shadow-sm">
                        HARPREET SINGH
                      </div>
                      <div className="font-mono text-[10px] text-dossier-muted uppercase tracking-tight">
                        SOFTWARE ENGINEER // 2026
                      </div>
                    </div>
                    <div className="font-mono text-[10px] font-semibold text-dossier-accent bg-dossier-surface/90 px-2 py-0.5 border border-dossier-border">
                      SWE · JVM
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Technical Specifications & Telemetry Card */}
            <Reveal direction="left" delay={300} duration={600}>
              <div className="p-4 sm:p-5 bg-dossier-surface/70 border border-dossier-border space-y-3.5 hover:border-dossier-accent/40 transition-colors duration-300">
                <div className="flex items-center justify-between pb-2 border-b border-dossier-border-subtle font-mono text-xs text-dossier-muted">
                  <span className="uppercase tracking-wider">ENGINEERING SPEC</span>
                  <span className="text-dossier-accent">LIVE TELEMETRY</span>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div>
                    <span className="text-dossier-muted block uppercase text-[10px] tracking-wider mb-0.5">
                      CORE SPECIALIZATION
                    </span>
                    <span className="text-dossier-primary font-medium flex items-center gap-1.5 text-xs">
                      <Server className="w-3.5 h-3.5 text-dossier-accent shrink-0" />
                      Backend Systems & RESTful Architectures
                    </span>
                  </div>

                  <div>
                    <span className="text-dossier-muted block uppercase text-[10px] tracking-wider mb-0.5">
                      PRIMARY RUNTIMES
                    </span>
                    <span className="text-dossier-secondary text-xs">
                      Java 17/21 · Spring Boot 3 · PostgreSQL
                    </span>
                  </div>

                  <div>
                    <span className="text-dossier-muted block uppercase text-[10px] tracking-wider mb-0.5">
                      SECURITY & AUTH
                    </span>
                    <span className="text-dossier-secondary flex items-center gap-1 text-xs">
                      <ShieldCheck className="w-3.5 h-3.5 text-dossier-accent shrink-0" />
                      Spring Security, Stateless JWT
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

        {/* Bottom Glassmorphic Cyber Telemetry Dock (Image 1 & 2 inspired) */}
        <Reveal direction="up" delay={500} duration={650}>
          <div className="mt-12 sm:mt-16 p-4 sm:p-5 rounded-xl bg-dossier-surface/70 backdrop-blur-md border border-white/10 shadow-2xl shadow-black/80 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
            {/* 1. Wireframe Orb & Core Systems */}
            <div className="flex items-center gap-3.5">
              <WireframeOrb size={44} />
              <div>
                <div className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                  CORE RUNTIMES
                </div>
                <div className="font-mono text-[11px] text-dossier-muted">
                  JAVA 21 · SPRING BOOT 3 · SQL
                </div>
              </div>
            </div>

            {/* 2. Architecture & Endpoints */}
            <div className="border-t sm:border-t-0 sm:border-l border-dossier-border-subtle pt-3 sm:pt-0 sm:pl-5">
              <div className="font-mono text-xs font-bold text-dossier-accent uppercase tracking-wider flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-dossier-accent" />
                DISTRIBUTED SERVICES
              </div>
              <div className="font-mono text-[11px] text-dossier-secondary">
                REST APIs · JWT · Scheduled Crons
              </div>
            </div>

            {/* 3. Verified Credentials */}
            <div className="border-t lg:border-t-0 lg:border-l border-dossier-border-subtle pt-3 lg:pt-0 lg:pl-5">
              <div className="font-mono text-xs font-bold text-white uppercase tracking-wider">
                NETAJI SUBHAS UNIV
              </div>
              <div className="font-mono text-[11px] text-dossier-muted">
                8.9 / 10.0 CGPA (LAST SEM QUALIFIER)
              </div>
            </div>

            {/* 4. Live Channel Action */}
            <div className="border-t lg:border-t-0 lg:border-l border-dossier-border-subtle pt-3 lg:pt-0 lg:pl-5 flex items-center justify-between sm:justify-start lg:justify-end gap-3">
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 px-4 py-2 bg-dossier-surface hover:bg-dossier-accent text-dossier-primary hover:text-dossier-bg border border-dossier-border hover:border-dossier-accent font-mono text-xs uppercase tracking-wider transition-all duration-200"
              >
                <span>DISPATCH INQUIRY</span>
                <ArrowDownRight className="w-3.5 h-3.5 text-dossier-accent group-hover:text-dossier-bg transition-colors" />
              </a>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
};
