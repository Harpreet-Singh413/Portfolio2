import React from 'react';
import type { Project } from '../../data/projects';
import { ExternalLink } from 'lucide-react';
import { SocialIcon } from '../ui/SocialIcon';
import { Reveal } from '../motion/Reveal';

interface ProjectPanelProps {
  project: Project;
}

export const ProjectPanel: React.FC<ProjectPanelProps> = ({ project }) => {
  return (
    <Reveal direction="up" duration={500}>
      <article className="border border-dossier-border bg-dossier-surface p-6 sm:p-8 space-y-5 hover:border-dossier-accent/40 transition-colors duration-300">
        {/* Top Header Rail: Number, Title & Action Links */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-dossier-border-subtle">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xl sm:text-2xl font-black text-dossier-accent tracking-tighter">
              //{project.number}
            </span>
            <span className="h-4 w-px bg-dossier-border" />
            <h3 className="text-xl sm:text-2xl font-black text-dossier-primary uppercase tracking-tight">
              {project.title}
            </h3>
          </div>

          {/* Action Links */}
          <div className="flex items-center gap-2.5 sm:gap-3 w-full sm:w-auto">
            <a
              href={project.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-dossier-secondary hover:text-white bg-dossier-bg border border-dossier-border hover:border-dossier-accent whitespace-nowrap transition-colors"
            >
              <SocialIcon platform="github" className="w-3.5 h-3.5" />
              <span>Repository</span>
            </a>

            <a
              href={project.links.live}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-3 py-1.5 font-mono text-xs uppercase tracking-wider font-semibold text-dossier-bg bg-dossier-primary hover:bg-white whitespace-nowrap transition-colors"
            >
              <span>Live Demo</span>
              <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* One-Line Description */}
        <p className="text-sm sm:text-base text-dossier-secondary font-normal leading-relaxed">
          {project.tagline}
        </p>

        {/* Tech Stack Badges */}
        <div className="pt-1 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs px-2.5 py-1 bg-dossier-bg border border-dossier-border text-dossier-secondary hover:text-dossier-primary hover:border-dossier-accent/50 transition-colors"
            >
              {tech}
            </span>
          ))}
        </div>
      </article>
    </Reveal>
  );
};
