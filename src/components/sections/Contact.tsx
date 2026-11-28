import React, { useState } from 'react';
import { siteConfig } from '../../data/site';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { ContactForm } from '../contact/ContactForm';
import { Mail, Copy, Check, Clock, ShieldCheck } from 'lucide-react';
import { SocialIcon } from '../ui/SocialIcon';
import { Reveal } from '../motion/Reveal';

export const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(siteConfig.socials.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="contact" className="py-20 md:py-28 border-b border-dossier-border-subtle bg-dossier-bg/85 backdrop-blur-[2px]">
      <Container>
        <SectionHeader
          number="07"
          title="COMMUNICATION & INQUIRIES"
          subtitle="Direct channel for internship opportunities, technical collaborations, and software inquiries"
          metadata="DISPATCH // SECURE COMMS"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Form Column (7 cols) */}
          <Reveal direction="up" delay={100} duration={600} className="lg:col-span-7">
            <ContactForm />
          </Reveal>

          {/* Direct Coordinates & Response Commitments (5 cols) */}
          <Reveal direction="left" delay={200} duration={600} className="lg:col-span-5 space-y-6">
            
            {/* Quick Email Copy Box */}
            <div className="p-6 bg-dossier-surface border border-dossier-border space-y-4 hover:border-dossier-accent/40 transition-colors duration-300">
              <div className="font-mono text-xs text-dossier-muted uppercase tracking-wider flex items-center justify-between pb-3 border-b border-dossier-border-subtle">
                <span>DIRECT ELECTRONIC MAIL</span>
                <Mail className="w-4 h-4 text-dossier-accent" />
              </div>

              <div>
                <span className="font-mono text-xs text-dossier-muted block mb-1">
                  OFFICIAL INBOX:
                </span>
                <a
                  href={`mailto:${siteConfig.socials.email}`}
                  className="font-mono text-sm sm:text-base font-semibold text-dossier-primary hover:text-dossier-accent transition-colors break-all"
                >
                  {siteConfig.socials.email}
                </a>
              </div>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-center gap-2 py-2.5 px-4 font-mono text-xs uppercase tracking-wider bg-dossier-bg hover:bg-dossier-surface-elevated border border-dossier-border hover:border-dossier-accent text-dossier-primary transition-colors cursor-pointer active:scale-[0.98]"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-dossier-accent" />
                    <span>COPIED TO CLIPBOARD</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-dossier-muted" />
                    <span>COPY EMAIL ADDRESS</span>
                  </>
                )}
              </button>
            </div>

            {/* Availability & SLA Metadata */}
            <div className="p-6 bg-dossier-surface border border-dossier-border space-y-4 font-mono text-xs hover:border-dossier-accent/40 transition-colors duration-300">
              <div className="text-dossier-muted uppercase tracking-wider pb-3 border-b border-dossier-border-subtle flex items-center justify-between">
                <span>AVAILABILITY METRICS</span>
                <Clock className="w-4 h-4 text-dossier-accent" />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-dossier-muted">RESPONSE TIME:</span>
                  <span className="text-dossier-primary font-semibold">&lt; 24 HOURS</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dossier-muted">TIMEZONE:</span>
                  <span className="text-dossier-primary">IST (UTC +05:30)</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-dossier-muted">WORK AUTHORIZATION:</span>
                  <span className="text-dossier-accent font-semibold">ELIGIBLE FOR HIRE</span>
                </div>
              </div>
            </div>

            {/* Verified Network Nodes */}
            <div className="p-6 bg-dossier-surface border border-dossier-border space-y-3 hover:border-dossier-accent/40 transition-colors duration-300">
              <div className="font-mono text-xs text-dossier-muted uppercase tracking-wider pb-2 border-b border-dossier-border-subtle flex items-center justify-between">
                <span>EXTERNAL IDENTITIES</span>
                <ShieldCheck className="w-4 h-4 text-dossier-accent" />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={siteConfig.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 bg-dossier-bg border border-dossier-border hover:border-dossier-accent font-mono text-xs text-dossier-secondary hover:text-white transition-colors hover:scale-[1.02]"
                >
                  <SocialIcon platform="linkedin" className="w-4 h-4 text-dossier-accent" />
                  <span>LinkedIn</span>
                </a>

                <a
                  href={siteConfig.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-2.5 bg-dossier-bg border border-dossier-border hover:border-dossier-accent font-mono text-xs text-dossier-secondary hover:text-white transition-colors hover:scale-[1.02]"
                >
                  <SocialIcon platform="github" className="w-4 h-4 text-dossier-accent" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>

          </Reveal>

        </div>
      </Container>
    </section>
  );
};
