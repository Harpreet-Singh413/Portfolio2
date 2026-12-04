import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { ContactForm } from '../contact/ContactForm';
import { SocialIcon } from '../ui/SocialIcon';
import { Reveal } from '../motion/Reveal';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 md:py-28 border-b border-dossier-border-subtle bg-transparent">
      <Container>
        <SectionHeader
          number="07"
          title="Let’s talk"
          subtitle="Open to internships and collaborations. I usually reply within a day."
          metadata="CONTACT // GET IN TOUCH"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Direct Contact Info (5 cols) */}
          <Reveal direction="up" delay={100} duration={600} className="lg:col-span-5 space-y-8">
            <p className="text-base sm:text-lg text-dossier-secondary leading-relaxed">
              Have an internship, backend role, or full-stack project in mind? Send a message or reach out directly.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-dossier-border bg-[#131110]/80 backdrop-blur-sm px-5 py-2.5 font-mono text-xs text-dossier-secondary hover:border-dossier-accent hover:text-dossier-primary transition-colors"
              >
                <SocialIcon platform="linkedin" className="w-4 h-4 text-dossier-accent" />
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-dossier-muted group-hover:text-dossier-accent transition-colors" />
              </a>

              <a
                href={siteConfig.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-dossier-border bg-[#131110]/80 backdrop-blur-sm px-5 py-2.5 font-mono text-xs text-dossier-secondary hover:border-dossier-accent hover:text-dossier-primary transition-colors"
              >
                <SocialIcon platform="github" className="w-4 h-4 text-dossier-accent" />
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-dossier-muted group-hover:text-dossier-accent transition-colors" />
              </a>
            </div>
          </Reveal>

          {/* Streamlined Message Form (7 cols) */}
          <Reveal direction="up" delay={180} duration={600} className="lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
};
