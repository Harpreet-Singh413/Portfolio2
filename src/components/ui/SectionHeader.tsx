import React from 'react';
import { useInView } from '../motion/useInView';

interface SectionHeaderProps {
  number: string;
  title: string;
  subtitle?: string;
  metadata?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  title,
  subtitle,
  metadata,
  className = '',
}) => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <div ref={ref} className={`mb-10 sm:mb-14 ${className}`}>
      {/* Dossier Meta Rail with Animated Border Draw */}
      <div className="relative pb-3 overflow-hidden">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs sm:text-sm text-dossier-accent tracking-widest-tech font-semibold">
              //{number}
            </span>
            <span className="h-2 w-px bg-dossier-border" />
            <span className="font-mono text-xs text-dossier-muted uppercase tracking-wider">
              SECTION
            </span>
          </div>
          {metadata && (
            <span className="font-mono text-xs text-dossier-muted tracking-tight">
              {metadata}
            </span>
          )}
        </div>

        {/* Animated Hairline Separator */}
        <div 
          className="absolute bottom-0 left-0 right-0 h-px bg-dossier-border-subtle origin-left transition-transform duration-700"
          style={{
            transform: inView ? 'scaleX(1)' : 'scaleX(0)',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </div>

      {/* Main Title & Subtitle with smooth reveal */}
      <div 
        className="mt-4 sm:mt-6 flex flex-col md:flex-row md:items-baseline md:justify-between gap-2 transition-all duration-600 delay-100"
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 12px, 0)',
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-dossier-primary uppercase">
          {title}
        </h2>
        {subtitle && (
          <p className="text-sm sm:text-base text-dossier-secondary max-w-xl font-normal">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
};
