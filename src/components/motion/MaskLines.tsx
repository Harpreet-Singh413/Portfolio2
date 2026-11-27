import React from 'react';
import { useInView } from './useInView';

interface MaskLinesProps {
  children: React.ReactNode;
  delay?: number;
  duration?: number;
  className?: string;
}

export const MaskLines: React.FC<MaskLinesProps> = ({
  children,
  delay = 0,
  duration = 600,
  className = '',
}) => {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div
        style={{
          transform: inView ? 'translate3d(0, 0, 0)' : 'translate3d(0, 105%, 0)',
          transitionDuration: `${duration}ms`,
          transitionDelay: `${delay}ms`,
          transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          willChange: inView ? 'auto' : 'transform',
        }}
      >
        {children}
      </div>
    </div>
  );
};
