import React from 'react';
import { Award, Calendar } from 'lucide-react';
import { educationData, type EducationItem } from '../../data/education';
import { groupTimelineItems } from '../../lib/timeline';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { Reveal } from '../motion/Reveal';

export const Education: React.FC = () => {
  const groups = groupTimelineItems<EducationItem>(educationData, (item) => item.institution);

  return (
    <section id="education" className="py-20 md:py-28 border-b border-dossier-border-subtle bg-transparent">
      <Container>
        <SectionHeader
          number="05"
          title="Education"
          subtitle="Where the fundamentals come from."
          metadata="CREDENTIALS // ACADEMIC TIMELINE"
        />

        <div className="rounded-2xl border border-dossier-border bg-[#131110]/80 backdrop-blur-sm p-6 sm:p-10">
          {groups.map((group, groupIdx) => {
            const isLastGroup = groupIdx === groups.length - 1;
            const isMulti = group.items.length > 1;
            const firstItem = group.items[0];
            const isCurrent = firstItem.period.includes('–');

            return (
              <Reveal key={group.key} direction="up" delay={groupIdx * 110} duration={550}>
                {!isMulti ? (
                  /* Single-milestone institution entry */
                  <div className="flex gap-4 sm:gap-6">
                    {/* Left rail + monogram */}
                    <div className="w-12 shrink-0 flex flex-col items-center">
                      <div
                        className={`relative z-10 w-12 h-12 rounded-xl border flex items-center justify-center font-serif italic text-base tracking-wide ${
                          isCurrent
                            ? 'border-dossier-accent bg-dossier-surface-elevated text-dossier-accent shadow-[0_0_20px_rgba(233,164,95,0.14)]'
                            : 'border-dossier-border bg-dossier-surface-elevated text-dossier-primary'
                        }`}
                        aria-hidden="true"
                      >
                        {group.monogram}
                      </div>
                      {!isLastGroup && (
                        <div className="w-px flex-1 bg-dossier-border my-2" />
                      )}
                    </div>

                    {/* Content */}
                    <div className={`flex-1 min-w-0 ${!isLastGroup ? 'pb-10' : ''}`}>
                      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 sm:gap-4">
                        <div className="space-y-1">
                          <h3 className="font-serif text-2xl sm:text-3xl text-dossier-primary tracking-tight leading-snug">
                            {group.key}
                          </h3>
                          <p className="text-sm sm:text-base font-medium text-dossier-primary">
                            {firstItem.degree}
                          </p>
                          <div className="flex flex-wrap items-center gap-2.5 pt-0.5 font-mono text-xs text-dossier-muted">
                            <span className="inline-flex items-center gap-1.5">
                              <Calendar className="w-3.5 h-3.5 text-dossier-accent" />
                              {firstItem.period}
                            </span>
                            {isCurrent && (
                              <span
                                className="inline-flex items-center gap-1.5 rounded-full border border-dossier-accent px-2.5 py-0.5 text-[11px] text-dossier-accent"
                                style={{ backgroundColor: 'var(--accent-glow)' }}
                              >
                                <span className="w-1.5 h-1.5 rounded-full bg-dossier-accent animate-pulse" />
                                Pursuing
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="inline-flex sm:flex-col sm:items-end items-center gap-2.5 sm:gap-1 self-start shrink-0 rounded-lg border border-dossier-border bg-dossier-bg px-3.5 py-2 font-mono">
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-dossier-primary whitespace-nowrap">
                            <Award className="w-3.5 h-3.5 text-dossier-accent shrink-0" />
                            {firstItem.metric}
                          </span>
                          <span className="text-[10px] uppercase tracking-wider text-dossier-muted whitespace-nowrap">
                            {firstItem.metricLabel}
                          </span>
                        </div>
                      </div>

                      {firstItem.notes && (
                        <p className="mt-3 text-sm text-dossier-secondary leading-relaxed max-w-2xl">
                          {firstItem.notes}
                        </p>
                      )}
                    </div>
                  </div>
                ) : (
                  /* LinkedIn-style grouped institution with nested milestone timeline */
                  <div>
                    {/* Institution Header Row */}
                    <div className="flex gap-4 sm:gap-6">
                      <div className="w-12 shrink-0 flex flex-col items-center">
                        <div
                          className="relative z-10 w-12 h-12 rounded-xl border border-dossier-border bg-dossier-surface-elevated flex items-center justify-center font-serif italic text-base tracking-wide text-dossier-primary"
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
                          {group.items.length} Academic Milestones · {group.items[group.items.length - 1].period}–{group.items[0].period}
                        </p>
                      </div>
                    </div>

                    {/* Nested School Milestones */}
                    <div>
                      {group.items.map((item, itemIdx) => {
                        const isLastItem = itemIdx === group.items.length - 1;
                        const showLineBelow = !isLastItem || !isLastGroup;

                        return (
                          <div key={item.degree} className="flex gap-4 sm:gap-6">
                            {/* Aligned inner rail + dot */}
                            <div className="w-12 shrink-0 relative flex flex-col items-center">
                              <div className="w-px h-5 bg-dossier-border" />
                              <span className="relative z-10 w-2.5 h-2.5 rounded-full bg-dossier-surface border-2 border-dossier-accent shrink-0" />
                              {showLineBelow && (
                                <div className="w-px flex-1 bg-dossier-border" />
                              )}
                            </div>

                            {/* Milestone Content */}
                            <div className={`flex-1 min-w-0 ${!isLastItem ? 'pb-6' : !isLastGroup ? 'pb-10' : ''}`}>
                              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4 rounded-xl border border-dossier-border-subtle bg-dossier-bg px-4 py-3.5 hover:border-dossier-border transition-colors">
                                <div className="space-y-0.5">
                                  <h4 className="text-base font-semibold text-dossier-primary">
                                    {item.degree}
                                  </h4>
                                  <div className="font-mono text-xs text-dossier-muted">
                                    {item.period}
                                  </div>
                                  {item.notes && (
                                    <p className="pt-1 text-xs text-dossier-secondary leading-relaxed">
                                      {item.notes}
                                    </p>
                                  )}
                                </div>

                                <div className="inline-flex sm:flex-col sm:items-end items-center gap-2 sm:gap-0.5 self-start sm:self-center shrink-0 font-mono">
                                  <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-dossier-primary whitespace-nowrap">
                                    <Award className="w-3.5 h-3.5 text-dossier-accent shrink-0" />
                                    {item.metric}
                                  </span>
                                  <span className="text-[10px] uppercase tracking-wider text-dossier-muted whitespace-nowrap">
                                    {item.metricLabel}
                                  </span>
                                </div>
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
