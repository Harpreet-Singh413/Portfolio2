import React from 'react';

const ITEMS = ['Java', 'Spring Boot', 'Spring Security', 'PostgreSQL', 'React', 'TypeScript', 'REST APIs', 'JWT', 'Docker', 'Tailwind'];

export const Marquee: React.FC = () => {
  const row = [...ITEMS, ...ITEMS];
  return (
    <div className="marquee relative z-10 overflow-hidden border-y border-dossier-border-subtle py-6 bg-[#0B0908]/45 backdrop-blur-[1px]" aria-hidden>
      <div className="marquee-track flex w-max items-center gap-10 whitespace-nowrap">
        {row.map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-serif text-3xl sm:text-5xl text-dossier-primary/80">
            <span className={i % 2 ? 'italic text-dossier-accent' : ''}>{t}</span>
            <span className="text-dossier-accent text-xl">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
};
