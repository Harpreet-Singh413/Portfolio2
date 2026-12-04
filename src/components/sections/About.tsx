import React from 'react';
import { FileDown } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../motion/Reveal';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 md:py-28 border-b border-dossier-border-subtle bg-transparent">
      <Container>
        <SectionHeader
          number="02"
          title={siteConfig.about.heading}
          subtitle="The short version of how I think about building software."
          metadata="IDENTITY DOSSIER // PROFILE"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          
          {/* Left Column: Bold Editorial Primary Statement */}
          <Reveal direction="up" delay={100} duration={600} className="lg:col-span-7 space-y-6">
            <h3 className="font-serif text-5xl sm:text-6xl md:text-7xl text-dossier-primary tracking-tight leading-[1.02]">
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
                <span>Download resume</span>
              </a>
            </div>
          </Reveal>

          {/* Right Column: Portrait Frame */}
          <Reveal direction="left" delay={200} duration={600} className="lg:col-span-5">
            <div className="group relative mx-auto max-w-sm lg:max-w-md lg:ml-auto rounded-xl overflow-hidden border border-dossier-border aspect-[4/5] bg-dossier-surface hover:border-dossier-accent/50 transition-colors duration-300">
              <img
                src={siteConfig.avatar}
                alt="Harpreet Singh"
                loading="lazy"
                className="w-full h-full object-cover object-top grayscale contrast-110 transition-all duration-700 group-hover:grayscale-0 group-hover:contrast-100 group-hover:scale-105"
              />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-dossier-bg/95 via-dossier-bg/50 to-transparent" />
              <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-dossier-primary/90">
                <span className="font-mono tracking-wider">JAVA · SPRING · AI</span>
                <span className="font-serif italic text-base text-dossier-accent">est. 2024</span>
              </div>
            </div>
          </Reveal>

        </div>
      </Container>
    </section>
  );
};
