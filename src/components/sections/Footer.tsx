import React from 'react';
import { ArrowUp, Mail } from 'lucide-react';
import { SocialIcon } from '../ui/SocialIcon';
import { siteConfig } from '../../data/site';
import { Container } from '../ui/Container';
import { Reveal } from '../motion/Reveal';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="relative z-10 bg-dossier-bg/85 backdrop-blur-[2px] border-t border-dossier-border pt-16 sm:pt-24 pb-12 overflow-hidden">
      <Container>
        {/* Navigation & Coordinates Header */}
        <Reveal direction="up" duration={600}>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-dossier-border-subtle items-start">
            
            {/* Identity & Technical Stamp (6 cols) */}
            <div className="md:col-span-6 space-y-3">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-dossier-accent" />
                <span className="font-mono text-sm font-bold text-dossier-primary tracking-widest uppercase">
                  HARPREET SINGH
                </span>
              </div>
              <p className="text-xs text-dossier-secondary max-w-md font-mono leading-relaxed">
                Software Engineer specializing in Java, Spring Boot, distributed backend services, and modern responsive interfaces.
              </p>
              <div className="font-mono text-[11px] text-dossier-muted">
                DOSSIER REVISION: 2026.04 // COMPILED IN JAMSHEDPUR, IN
              </div>
            </div>

            {/* Social Nodes & Direct Links (4 cols) */}
            <div className="md:col-span-4 space-y-2">
              <div className="font-mono text-xs text-dossier-muted uppercase tracking-wider mb-2">
                // NETWORK COORDINATES
              </div>
              <div className="flex flex-wrap gap-4 font-mono text-xs">
                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-dossier-secondary hover:text-dossier-primary transition-colors"
                >
                  <SocialIcon platform="github" className="w-3.5 h-3.5 text-dossier-accent" />
                  <span>GitHub</span>
                </a>

                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-dossier-secondary hover:text-dossier-primary transition-colors"
                >
                  <SocialIcon platform="linkedin" className="w-3.5 h-3.5 text-dossier-accent" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={siteConfig.socials.leetcode}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-dossier-secondary hover:text-dossier-primary transition-colors"
                >
                  <SocialIcon platform="leetcode" className="w-3.5 h-3.5 text-dossier-accent" />
                  <span>LeetCode</span>
                </a>

                <a
                  href={`mailto:${siteConfig.socials.email}`}
                  className="inline-flex items-center gap-1.5 text-dossier-secondary hover:text-dossier-primary transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-dossier-accent" />
                  <span>Email</span>
                </a>
              </div>
            </div>

            {/* Back to Top Control (2 cols) */}
            <div className="md:col-span-2 flex md:justify-end">
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-2 p-2.5 bg-dossier-surface hover:bg-dossier-surface-elevated border border-dossier-border hover:border-dossier-accent font-mono text-xs uppercase tracking-wider text-dossier-primary transition-colors cursor-pointer"
                aria-label="Back to top"
              >
                <span>TOP</span>
                <ArrowUp className="w-4 h-4 text-dossier-accent" />
              </button>
            </div>

          </div>
        </Reveal>

        {/* Large Typographic Closing Signature */}
        <Reveal direction="up" duration={700} delay={150}>
          <div className="pt-12 pb-8 select-none overflow-hidden">
            <div className="text-4xl sm:text-6xl md:text-7xl lg:text-[6.8vw] font-black leading-none tracking-tightest uppercase text-dossier-surface-elevated/40 hover:text-dossier-surface-elevated/70 transition-colors duration-300 font-sans whitespace-nowrap">
              HARPREET SINGH
            </div>
          </div>
        </Reveal>

        {/* Bottom Technical Notice */}
        <Reveal direction="none" duration={500} delay={250}>
          <div className="pt-6 border-t border-dossier-border-subtle flex flex-col sm:flex-row items-center justify-between gap-3 font-mono text-[11px] text-dossier-muted">
            <div>
              &copy; 2026 Harpreet Singh. Engineering Dossier.
            </div>
            <div>
              BUILT WITH REACT · VITE · TYPESCRIPT · TAILWIND CSS
            </div>
          </div>
        </Reveal>
      </Container>
    </footer>
  );
};
