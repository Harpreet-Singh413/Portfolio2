import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/projects';
import { SocialIcon } from '../ui/SocialIcon';
import { Reveal } from '../motion/Reveal';

/** Clean screenshot showcase frame with subtle hover tilt and zero browser chrome. */
const Visual: React.FC<{ project: Project }> = ({ project }) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${px * 4}deg) rotateX(${py * -4}deg) scale(1.01)`;
  };
  const reset = () => {
    if (ref.current) ref.current.style.transform = 'perspective(1200px) rotateX(0) rotateY(0) scale(1)';
  };

  return (
    <a
      href={project.links.live}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open ${project.title} live demo`}
      onMouseMove={onMove}
      onMouseLeave={reset}
      className="group block"
    >
      <div
        ref={ref}
        className="relative rounded-xl border border-dossier-border bg-[#131110]/85 backdrop-blur-sm overflow-hidden shadow-2xl shadow-black/50 transition-all duration-300 ease-out group-hover:border-dossier-accent"
      >
        {project.image && (
          <img
            src={project.image}
            alt={`${project.title} application screenshot`}
            loading="lazy"
            className="w-full h-auto block object-cover transition-transform duration-500 group-hover:scale-[1.015]"
          />
        )}
      </div>
    </a>
  );
};

export const ProjectPanel: React.FC<{ project: Project }> = ({ project }) => {
  const flip = Number(project.number) % 2 === 0;
  return (
    <Reveal direction="up" duration={900}>
      <article className={`space-y-8 lg:space-y-10 ${project.number === '01' ? '' : 'pt-14 sm:pt-20 border-t border-dossier-border-subtle'}`}>
        {/* Spacious full-width project title row */}
        <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-3">
          <div className="flex items-baseline gap-4">
            <span className="font-serif italic text-4xl sm:text-5xl text-dossier-accent">{project.number}</span>
            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl leading-tight text-dossier-primary">
              {project.title}
            </h3>
          </div>
          <span className="font-mono text-xs uppercase tracking-widest text-dossier-muted">
            Full-Stack Case Study
          </span>
        </div>

        {/* Balanced, airy split: 7 cols screenshot / 5 cols details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className={`lg:col-span-7 ${flip ? 'lg:order-2' : ''}`}>
            <Visual project={project} />
          </div>

          <div className={`lg:col-span-5 space-y-6 ${flip ? 'lg:order-1' : ''}`}>
            <p className="text-base sm:text-lg text-dossier-primary/90 leading-relaxed">
              {project.tagline}
            </p>

            <ul className="space-y-3 text-sm text-dossier-secondary leading-relaxed">
              {project.features.slice(0, 3).map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="text-dossier-accent mt-0.5 shrink-0">✦</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2 pt-1">
              {project.stack.slice(0, 6).map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-dossier-border bg-[#131110]/75 backdrop-blur-sm px-3 py-1 font-mono text-[11px] text-dossier-secondary transition-colors hover:border-dossier-accent hover:text-dossier-accent"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 rounded-full bg-dossier-primary px-6 py-2.5 text-sm font-medium text-dossier-bg transition-colors hover:bg-dossier-accent"
              >
                Live demo <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-dossier-border px-6 py-2.5 text-sm text-dossier-primary transition-colors hover:border-dossier-accent hover:text-dossier-accent"
              >
                <SocialIcon platform="github" className="w-4 h-4" /> Code
              </a>
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
};
