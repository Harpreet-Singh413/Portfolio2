import React from 'react';
import { useInView } from '../motion/useInView';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  metadata?: string;
  className?: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, className = '' }) => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.15 });
  const ease = 'cubic-bezier(0.16, 1, 0.3, 1)';
  return (
    <div ref={ref} className={`mb-12 sm:mb-16 ${className}`}>
      <div className="relative flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-8">
        <div>
          <div className="overflow-hidden pb-2">
            <h2
              className="font-serif text-5xl sm:text-6xl md:text-7xl leading-[0.95] tracking-tight text-dossier-primary transition-transform duration-[900ms]"
              style={{ transform: inView ? 'translate3d(0,0,0)' : 'translate3d(0,110%,0)', transitionTimingFunction: ease }}
            >
              {title}
            </h2>
          </div>
        </div>
        {subtitle && (
          <p
            className="max-w-sm text-sm sm:text-base text-dossier-secondary leading-relaxed transition-all duration-700 delay-200"
            style={{ opacity: inView ? 1 : 0, transform: inView ? 'none' : 'translate3d(0,12px,0)' }}
          >
            {subtitle}
          </p>
        )}
        <div
          className="absolute bottom-0 left-0 right-0 h-px bg-dossier-border origin-left transition-transform duration-[1200ms]"
          style={{ transform: inView ? 'scaleX(1)' : 'scaleX(0)', transitionTimingFunction: ease }}
        />
      </div>
    </div>
  );
};
