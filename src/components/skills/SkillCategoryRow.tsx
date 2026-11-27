import React from 'react';
import type { SkillCategory } from '../../data/skills';
import { IconTile } from './IconTile';
import { Reveal } from '../motion/Reveal';

interface SkillCategoryRowProps {
  category: SkillCategory;
  index: number;
}

export const SkillCategoryRow: React.FC<SkillCategoryRowProps> = ({ category, index }) => {
  return (
    <Reveal direction="up" delay={index * 60} duration={500}>
      <div className="py-6 sm:py-8 border-b border-dossier-border-subtle grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Category Info Rail (4 cols) */}
        <div className="lg:col-span-4 space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-mono text-xs text-dossier-accent font-semibold">
              [0{index + 1}]
            </span>
            <h3 className="text-base sm:text-lg font-bold text-dossier-primary tracking-tight">
              {category.title}
            </h3>
          </div>
          <p className="text-xs text-dossier-secondary max-w-sm leading-relaxed">
            {category.description}
          </p>
        </div>

        {/* Categorized Tech Icons Row (8 cols) */}
        <div className="lg:col-span-8 flex flex-wrap items-center gap-3 sm:gap-4">
          {category.items.map((skill) => (
            <IconTile key={skill.id} skill={skill} />
          ))}
        </div>
      </div>
    </Reveal>
  );
};
