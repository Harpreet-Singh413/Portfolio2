import React, { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../data/projects';
import { SocialIcon } from '../ui/SocialIcon';
import { Reveal } from '../motion/Reveal';

const ROLE_DOT: Record<string, string> = {
  client: 'bg-sky-300', gateway: 'bg-dossier-accent', service: 'bg-violet-300', storage: 'bg-emerald-300', external: 'bg-rose-300',
};

/** Browser-style frame with a tilt-on-hover. Shows a screenshot if `project.image` exists, otherwise the system architecture. */
const Visual: React.FC<{ project: Project }> = ({ project }) => {
  const ref = useRef<HTMLDivElement>(null);
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1100px) rotateY(${px * 6}deg) rotateX(${py * -6}deg) scale(1.015)`;
  };
  const reset = () => { if (ref.current) ref.current.style.transform = 'perspective(1100px) rotateX(0) rotateY(0) scale(1)'; };

  return (
    <a href={project.links.live} target="_blank" rel="noopener noreferrer" aria-label={`Open ${project.title} live demo`} onMouseMove={onMove} onMouseLeave={reset} className="block">
      <div ref={ref} className="rounded-2xl border border-dossier-border bg-dossier-surface overflow-hidden shadow-2xl shadow-black/60 transition-transform duration-300 ease-out">
        <div className="flex items-center gap-2 px-4 py-3 border-b border-dossier-border-subtle bg-dossier-surface-elevated/60">
          <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]/80" /><span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]/80" /><span className="w-2.5 h-2.5 rounded-full bg-[#28c840]/80" />
          <span className="ml-3 flex-1 truncate rounded-md bg-dossier-bg/70 px-3 py-1 font-mono text-[11px] text-dossier-muted">{project.links.live.replace('https://', '')}</span>
        </div>
        {project.image ? (
          <img src={project.image} alt={`${project.title} screenshot`} loading="lazy" className="w-full aspect-[16/10] object-cover object-top" />
        ) : (
          <div className="relative aspect-[16/10] p-6 sm:p-8 flex flex-col justify-center gap-2.5 bg-[radial-gradient(circle_at_30%_20%,rgba(233,164,95,0.10),transparent_60%)]">
            {project.systemFlow.map((s, i) => (
              <div key={s.label} className="flex items-center gap-3" style={{ marginLeft: `${i % 2 ? 28 : 0}px` }}>
                <span className={`w-2 h-2 rounded-full ${ROLE_DOT[s.role]}`} />
                <div className="flex-1 flex items-center justify-between rounded-lg border border-dossier-border bg-dossier-bg/70 px-3.5 py-2">
                  <span className="text-sm text-dossier-primary">{s.label}</span>
                  <span className="hidden sm:block font-mono text-[11px] text-dossier-muted">{s.subtext}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </a>
  );
};

export const ProjectPanel: React.FC<{ project: Project }> = ({ project }) => {
  const flip = Number(project.number) % 2 === 0;
  return (
    <Reveal direction="up" duration={900}>
      <article className={`grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center py-10 sm:py-14 ${project.number === '01' ? '' : 'border-t border-dossier-border-subtle'}`}>
        <div className={`lg:col-span-5 space-y-6 ${flip ? 'lg:order-2' : ''}`}>
          <div className="flex items-baseline gap-4">
            <span className="font-serif italic text-5xl text-dossier-accent">{project.number}</span>
            <h3 className="font-serif text-4xl sm:text-5xl leading-none text-dossier-primary">{project.title}</h3>
          </div>
          <p className="text-dossier-secondary leading-relaxed">{project.tagline}</p>
          <ul className="space-y-2 text-sm text-dossier-secondary">
            {project.features.slice(0, 3).map((f) => (
              <li key={f} className="flex gap-3"><span className="text-dossier-accent mt-0.5">✦</span>{f}</li>
            ))}
          </ul>
          <div className="flex flex-wrap gap-2">
            {project.stack.slice(0, 7).map((t) => (
              <span key={t} className="rounded-full border border-dossier-border px-3 py-1 font-mono text-[11px] text-dossier-secondary transition-colors hover:border-dossier-accent hover:text-dossier-accent">{t}</span>
            ))}
          </div>
          <div className="flex items-center gap-3 pt-2">
            <a href={project.links.live} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 rounded-full bg-dossier-primary px-6 py-3 text-sm font-medium text-dossier-bg transition-colors hover:bg-dossier-accent">
              Live demo <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-dossier-border px-6 py-3 text-sm text-dossier-primary transition-colors hover:border-dossier-accent hover:text-dossier-accent">
              <SocialIcon platform="github" className="w-4 h-4" /> Code
            </a>
          </div>
        </div>
        <div className={`lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}><Visual project={project} /></div>
      </article>
    </Reveal>
  );
};
