import React from 'react';
import type { Project } from '../../data/projects';
import { SystemSketch } from './SystemSketch';
import { ExternalLink, CheckCircle2, Layers } from 'lucide-react';
import { SocialIcon } from '../ui/SocialIcon';
import { Reveal } from '../motion/Reveal';

interface ProjectPanelProps {
  project: Project;
}

export const ProjectPanel: React.FC<ProjectPanelProps> = ({ project }) => {
  return (
    <Reveal direction="up" duration={650}>
      <article className="border border-dossier-border bg-dossier-surface p-6 sm:p-8 md:p-10 space-y-8 hover:border-dossier-accent/30 transition-colors duration-300">
        {/* Dossier Header Rail */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-dossier-border-subtle">
          <div className="flex items-center gap-3">
            <span className="font-mono text-2xl sm:text-3xl font-black text-dossier-accent tracking-tighter">
              //{project.number}
            </span>
            <span className="h-4 w-px bg-dossier-border" />
            <span className="font-mono text-xs uppercase tracking-widest text-dossier-muted">
              CASE STUDY DOSSIER
            </span>
          </div>

          {/* Action Links */}
          <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 font-mono text-xs uppercase tracking-wider text-dossier-secondary hover:text-white bg-dossier-bg border border-dossier-border hover:border-dossier-accent whitespace-nowrap transition-colors"
            >
              <SocialIcon platform="github" className="w-3.5 h-3.5" />
              <span>Repository</span>
            </a>

            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-2 font-mono text-xs uppercase tracking-wider font-semibold text-dossier-bg bg-dossier-primary hover:bg-white whitespace-nowrap transition-colors"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Title & Narrative */}
        <div className="space-y-3">
          <h3 className="text-2xl sm:text-3xl md:text-4xl font-black text-dossier-primary uppercase tracking-tight">
            {project.title}
          </h3>
          <p className="font-mono text-xs sm:text-sm text-dossier-accent tracking-wide">
            {project.tagline}
          </p>
          <p className="text-sm sm:text-base text-dossier-secondary leading-relaxed pt-1 max-w-4xl">
            {project.description}
          </p>
        </div>

        {/* System Flow Sketch */}
        <div className="pt-2">
          <SystemSketch steps={project.systemFlow} />
        </div>

        {/* Two-Column Deep-Dive: Key Features & Technical Stack */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4 border-t border-dossier-border-subtle">
          {/* Verified Feature Checklist (7 cols) */}
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-dossier-primary uppercase tracking-wider pb-2 border-b border-dossier-border-subtle/60">
              <CheckCircle2 className="w-4 h-4 text-dossier-accent" />
              <span>Core Engineered Functionality</span>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {project.features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-2 text-xs text-dossier-secondary leading-relaxed hover:text-dossier-primary transition-colors">
                  <span className="font-mono text-[10px] text-dossier-accent shrink-0 mt-0.5 font-bold">
                    0{idx + 1}.
                  </span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Stack Tags (5 cols) */}
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs font-semibold text-dossier-primary uppercase tracking-wider pb-2 border-b border-dossier-border-subtle/60">
              <Layers className="w-4 h-4 text-dossier-accent" />
              <span>Technologies & Libraries</span>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs px-2.5 py-1 bg-dossier-bg border border-dossier-border text-dossier-secondary hover:text-dossier-primary hover:border-dossier-accent/50 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </article>
    </Reveal>
  );
};
