import React from 'react';
import { educationData } from '../../data/education';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { GraduationCap, Award } from 'lucide-react';
import { Reveal } from '../motion/Reveal';

export const Education: React.FC = () => {
  return (
    <section id="education" className="py-20 md:py-28 border-b border-dossier-border-subtle bg-dossier-bg/85 backdrop-blur-[2px]">
      <Container>
        <SectionHeader
          number="05"
          title="ACADEMIC BACKGROUND"
          subtitle="Formal computer applications curriculum, foundational coursework, and verified evaluation records"
          metadata="CREDENTIALS // ACADEMIC DOSSIER"
        />

        {/* Editorial Ledger Layout with Staggered Reveal */}
        <div className="border border-dossier-border bg-dossier-surface divide-y divide-dossier-border-subtle">
          {educationData.map((edu, idx) => (
            <Reveal key={edu.degree} direction="up" delay={idx * 100} duration={500}>
              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-6 items-center hover:bg-dossier-surface-elevated/40 transition-colors">
                {/* Year & Index (3 cols) */}
                <div className="md:col-span-3 space-y-1 font-mono">
                  <div className="text-xs text-dossier-muted tracking-widest-tech uppercase flex items-center gap-2">
                    <span className="text-dossier-accent font-bold">0{idx + 1}.</span>
                    <span>{edu.period}</span>
                  </div>
                  <div className="text-[11px] text-dossier-muted">
                    RECORD // VERIFIED
                  </div>
                </div>

                {/* Institution & Degree (6 cols) */}
                <div className="md:col-span-6 space-y-1.5">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-4 h-4 text-dossier-accent shrink-0" />
                    <h3 className="text-lg sm:text-xl font-bold text-dossier-primary tracking-tight">
                      {edu.degree}
                    </h3>
                  </div>
                  <p className="text-sm text-dossier-secondary font-medium">
                    {edu.institution}
                  </p>
                  {edu.notes && (
                    <p className="text-xs text-dossier-muted pt-0.5 leading-relaxed">
                      {edu.notes}
                    </p>
                  )}
                </div>

                {/* Verified Grade / Evaluation Badge (3 cols) */}
                <div className="md:col-span-3 flex md:flex-col md:items-end justify-between font-mono">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-dossier-bg border border-dossier-border text-dossier-primary">
                    <Award className="w-3.5 h-3.5 text-dossier-accent" />
                    <span className="text-sm font-bold">{edu.metric}</span>
                  </div>
                  <span className="text-[11px] text-dossier-muted mt-1 uppercase tracking-wider">
                    {edu.metricLabel}
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
