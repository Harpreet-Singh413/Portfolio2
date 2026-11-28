import React from 'react';
import { projectsData } from '../../data/projects';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { ProjectPanel } from '../projects/ProjectPanel';

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 md:py-28 border-b border-dossier-border-subtle bg-dossier-bg/85 backdrop-blur-[2px]">
      <Container>
        <SectionHeader
          number="04"
          title="FEATURED SOFTWARE SYSTEMS"
          subtitle="Production architectures, scheduled cron jobs, and full-stack software systems"
          metadata="ARCHIVES // EVIDENCE OF WORK"
        />

        {/* Case Study Panels */}
        <div className="space-y-12 sm:space-y-16">
          {projectsData.map((project) => (
            <ProjectPanel key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
};
