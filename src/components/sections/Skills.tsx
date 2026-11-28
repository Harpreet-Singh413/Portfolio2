import React from 'react';
import { skillCategories } from '../../data/skills';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { SkillCategoryRow } from '../skills/SkillCategoryRow';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 md:py-28 border-b border-dossier-border-subtle bg-dossier-bg/85 backdrop-blur-[2px]">
      <Container>
        <SectionHeader
          number="03"
          title="Toolkit"
          subtitle="What I reach for, grouped by what it does."
          metadata="TAXONOMY // SYSTEM RUNTIMES"
        />

        {/* Categorized Rows */}
        <div className="divide-y divide-dossier-border-subtle border-t border-dossier-border-subtle">
          {skillCategories.map((category, index) => (
            <SkillCategoryRow
              key={category.id}
              category={category}
              index={index}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};
