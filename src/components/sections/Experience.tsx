import React from 'react';
import { experienceData } from '../../data/experience';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Briefcase, MapPin, Calendar, CheckCircle2 } from 'lucide-react';
import { Reveal } from '../motion/Reveal';

export const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-20 md:py-28 border-b border-dossier-border-subtle bg-dossier-bg/85 backdrop-blur-[2px]">
      <Container>
        <SectionHeader
          number="06"
          title="PROFESSIONAL EXPERIENCE"
          subtitle="Industry internship, engineering practice, and practical collaborative contributions"
          metadata="WORK HISTORY // VERIFIED TIMELINE"
        />

        <div className="space-y-8">
          {experienceData.map((exp) => (
            <Reveal key={exp.role} direction="up" duration={600}>
              <div className="border border-dossier-border bg-dossier-surface p-6 sm:p-8 md:p-10 space-y-6 hover:border-dossier-accent/30 transition-colors duration-300">
                {/* Header Telemetry */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-5 border-b border-dossier-border-subtle">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-dossier-accent shrink-0" />
                      <h3 className="text-xl sm:text-2xl font-bold text-dossier-primary uppercase tracking-tight">
                        {exp.role}
                      </h3>
                    </div>
                    <div className="font-mono text-sm font-semibold text-dossier-accent tracking-wide">
                      {exp.organization}
                    </div>
                  </div>

                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-2 font-mono text-xs text-dossier-muted">
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-dossier-secondary" />
                      {exp.period}
                    </span>
                    {exp.location && (
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-dossier-secondary" />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                {/* Factual Bullet Points */}
                <div className="space-y-3">
                  <div className="font-mono text-xs text-dossier-muted uppercase tracking-wider">
                    // SCOPE OF WORK & CONTRIBUTIONS
                  </div>
                  <ul className="space-y-2.5">
                    {exp.points.map((point, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-dossier-secondary leading-relaxed hover:text-dossier-primary transition-colors">
                        <CheckCircle2 className="w-4 h-4 text-dossier-accent shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Stack Used in Internship */}
                <div className="pt-4 border-t border-dossier-border-subtle flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-dossier-muted mr-2 uppercase">
                    STACK UTILIZED:
                  </span>
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 bg-dossier-bg border border-dossier-border text-dossier-primary hover:border-dossier-accent/50 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
};
