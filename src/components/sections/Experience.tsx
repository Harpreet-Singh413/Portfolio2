import React from 'react';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { experienceData, type ExperienceItem } from '../../data/experience';
import { groupTimelineItems } from '../../lib/timeline';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../motion/Reveal';

const RoleDetails: React.FC<{ item: ExperienceItem }> = ({ item }) => (
  <div className="space-y-5">
    <ul className="space-y-2.5">
      {item.points.map((point, idx) => (
        <li
          key={idx}
          className="flex items-start gap-3 text-sm text-dossier-secondary leading-relaxed hover:text-dossier-primary transition-colors"
        >
          <CheckCircle2 className="w-4 h-4 text-dossier-accent shrink-0 mt-0.5" />
          <span>{point}</span>
        </li>
      ))}
    </ul>

    <div className="flex flex-wrap items-center gap-2 pt-1">
      {item.techStack.map((tech) => (
        <span
          key={tech}
          className="rounded-full border border-dossier-border bg-dossier-bg px-3 py-1 font-mono text-[11px] text-dossier-secondary hover:border-dossier-accent hover:text-dossier-primary transition-colors"
        >
          {tech}
        </span>
      ))}
    </div>
  </div>
);

export const Experience: React.FC = () => {
  const groups = groupTimelineItems<ExperienceItem>(experienceData, (item) => item.organization);

  return (
    <section id="experience" className="py-20 md:py-28 border-b border-dossier-border-subtle bg-transparent">
      <Container>
        <SectionHeader
          number="06"
          title="Experience"
          subtitle="Real code, real team, real deadlines."
          metadata="WORK HISTORY // VERIFIED TIMELINE"
        />

        <div className="rounded-2xl border border-dossier-border bg-[#131110]/80 backdrop-blur-sm p-6 sm:p-10">
          {groups.map((group, groupIdx) => {
            const isLastGroup = groupIdx === groups.length - 1;
            const isMulti = group.items.length > 1;
            const firstItem = group.items[0];

            return (
              <Reveal key={group.key} direction="up" delay={groupIdx * 110} duration={550}>
                {!isMulti ? (
                  /* Single-role organization entry with timeline rail */
                  <div className="flex gap-4 sm:gap-6">
                    <div className="w-12 shrink-0 flex flex-col items-center">
                      <div
                        className="relative z-10 w-12 h-12 rounded-xl border border-dossier-accent bg-dossier-surface-elevated flex items-center justify-center font-serif italic text-base tracking-wide text-dossier-accent shadow-[0_0_20px_rgba(233,164,95,0.14)]"
                        aria-hidden="true"
                      >
                        {group.monogram}
                      </div>
                      <div className="w-px flex-1 bg-dossier-border my-2" />
                      {isLastGroup && (
                        <span
                          className="w-2.5 h-2.5 rounded-full border-2 border-dossier-accent bg-dossier-surface shrink-0"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className={`flex-1 min-w-0 ${!isLastGroup ? 'pb-10' : ''}`}>
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4 pb-5 border-b border-dossier-border-subtle">
                        <div className="space-y-1">
                          <h3 className="font-serif text-2xl sm:text-3xl text-dossier-primary tracking-tight leading-snug">
                            {group.key}
                          </h3>
                          <p className="text-sm sm:text-base font-semibold text-dossier-primary tracking-wide">
                            {firstItem.role}
                          </p>
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 font-mono text-xs text-dossier-muted">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-dossier-accent" />
                              {firstItem.period}
                            </span>
                            {firstItem.location && (
                              <span className="inline-flex items-center gap-1.5">
                                <MapPin className="w-3.5 h-3.5 text-dossier-accent" />
                                {firstItem.location}
                              </span>
                            )}
                          </div>
                        </div>

                        <span
                          className="inline-flex items-center gap-1.5 self-start shrink-0 rounded-full border border-dossier-accent px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-dossier-accent"
                          style={{ backgroundColor: 'var(--accent-glow)' }}
                        >
                          <Briefcase className="w-3 h-3" />
                          Internship
                        </span>
                      </div>

                      <div className="pt-5">
                        <RoleDetails item={firstItem} />
                      </div>
                    </div>
                  </div>
                ) : (
                  /* LinkedIn-style grouped organization with nested roles */
                  <div>
                    <div className="flex gap-4 sm:gap-6">
                      <div className="w-12 shrink-0 flex flex-col items-center">
                        <div
                          className="relative z-10 w-12 h-12 rounded-xl border border-dossier-accent bg-dossier-surface-elevated flex items-center justify-center font-serif italic text-base tracking-wide text-dossier-accent shadow-[0_0_20px_rgba(233,164,95,0.14)]"
                          aria-hidden="true"
                        >
                          {group.monogram}
                        </div>
                        <div className="w-px flex-1 bg-dossier-border mt-2" />
                      </div>

                      <div className="flex-1 min-w-0 pb-5">
                        <h3 className="font-serif text-2xl sm:text-3xl text-dossier-primary tracking-tight leading-snug">
                          {group.key}
                        </h3>
                        <p className="mt-0.5 font-mono text-xs text-dossier-muted">
                          {group.items.length} Roles
                        </p>
                      </div>
                    </div>

                    <div>
                      {group.items.map((item, itemIdx) => {
                        const isLastItem = itemIdx === group.items.length - 1;
                        const showLineBelow = !isLastItem || !isLastGroup;

                        return (
                          <div key={`${item.role}-${item.period}`} className="flex gap-4 sm:gap-6">
                            <div className="w-12 shrink-0 relative flex flex-col items-center">
                              <div className="w-px h-5 bg-dossier-border" />
                              <span className="relative z-10 w-2.5 h-2.5 rounded-full bg-dossier-surface border-2 border-dossier-accent shrink-0" />
                              {showLineBelow && <div className="w-px flex-1 bg-dossier-border" />}
                            </div>

                            <div className={`flex-1 min-w-0 ${!isLastItem ? 'pb-6' : !isLastGroup ? 'pb-10' : ''}`}>
                              <div className="rounded-xl border border-dossier-border-subtle bg-dossier-bg p-5 space-y-4">
                                <div className="space-y-1">
                                  <h4 className="text-base font-semibold text-dossier-primary">
                                    {item.role}
                                  </h4>
                                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-dossier-muted">
                                    <span className="inline-flex items-center gap-1.5">
                                      <Calendar className="w-3.5 h-3.5 text-dossier-accent" />
                                      {item.period}
                                    </span>
                                    {item.location && (
                                      <span className="inline-flex items-center gap-1.5">
                                        <MapPin className="w-3.5 h-3.5 text-dossier-accent" />
                                        {item.location}
                                      </span>
                                    )}
                                  </div>
                                </div>
                                <RoleDetails item={item} />
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
