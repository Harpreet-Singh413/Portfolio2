import React from 'react';
import { FileDown, Compass, CheckCircle2, Code2 } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../motion/Reveal';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 border-b border-dossier-border-subtle bg-dossier-bg/85 backdrop-blur-[2px]">
      <Container>
        <SectionHeader
          number="02"
          title={siteConfig.about.heading}
          subtitle="Engineering philosophy, core focus areas, and technical objectives"
          metadata="IDENTITY DOSSIER // PROFILE"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Bold Editorial Primary Statement */}
          <Reveal direction="up" delay={100} duration={600} className="lg:col-span-7 space-y-6">
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black text-dossier-primary tracking-tight uppercase leading-tight">
              {siteConfig.about.primaryStatement}
            </h3>

            <p className="text-lg sm:text-xl text-dossier-secondary leading-relaxed font-light">
              {siteConfig.about.body}
            </p>

            <div className="pt-4 flex items-center gap-4">
              <a
                href={siteConfig.resume.path}
                download={siteConfig.resume.downloadName}
                className="group inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs uppercase tracking-wider font-medium text-dossier-primary bg-dossier-surface hover:bg-dossier-surface-elevated border border-dossier-border hover:border-dossier-accent transition-colors"
              >
                <FileDown className="w-4 h-4 text-dossier-accent transition-transform duration-200 group-hover:-translate-y-0.5" />
                <span>Download Complete Resume</span>
              </a>
            </div>
          </Reveal>

          {/* Right Column: Architectural Highlights Dossier Box */}
          <Reveal direction="left" delay={200} duration={600} className="lg:col-span-5">
            <div className="bg-dossier-surface border border-dossier-border p-6 sm:p-8 space-y-6 hover:border-dossier-accent/40 transition-colors duration-300">
              <div className="font-mono text-xs text-dossier-muted uppercase tracking-widest pb-3 border-b border-dossier-border-subtle flex items-center justify-between">
                <span>// ENGINEERING CRITERIA</span>
                <Compass className="w-4 h-4 text-dossier-accent" />
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-dossier-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase text-dossier-primary">
                      Reliable Backend Architectures
                    </h4>
                    <p className="text-xs text-dossier-secondary mt-0.5 leading-relaxed">
                      Committed to strongly typed systems with Java, Spring Boot, robust data validation, and clean REST conventions.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Code2 className="w-4 h-4 text-dossier-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase text-dossier-primary">
                      Modern Frontend Integration
                    </h4>
                    <p className="text-xs text-dossier-secondary mt-0.5 leading-relaxed">
                      Bridging backend endpoints with high-performance React and Vite user interfaces, ensuring seamless state synchronization.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-dossier-accent shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-mono text-xs font-semibold uppercase text-dossier-primary">
                      Disciplined Engineering Hygiene
                    </h4>
                    <p className="text-xs text-dossier-secondary mt-0.5 leading-relaxed">
                      Prioritizing security (Spring Security, JWT), unit/mock testing (JUnit, Mockito), and thorough API documentation (OpenAPI).
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-dossier-border-subtle font-mono text-[11px] text-dossier-muted flex justify-between">
                <span>ORIENTATION: BACKEND & SYSTEMS</span>
                <span className="text-dossier-accent">EST. 2024–PRESENT</span>
              </div>
            </div>
          </Reveal>

        </div>
      </Container>
    </section>
  );
};
