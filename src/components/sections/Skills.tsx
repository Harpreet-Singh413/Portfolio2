import React from 'react';
import { skillCategories } from '../../data/skills';
import { Container } from '../ui/Container';
import { SectionHeader } from '../ui/SectionHeader';
import { SkillCategoryRow } from '../skills/SkillCategoryRow';
import { Info } from 'lucide-react';

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-20 md:py-28 border-b border-dossier-border-subtle bg-dossier-bg/85 backdrop-blur-[2px]">
      <Container>
        <SectionHeader
          number="03"
          title="TECHNICAL CAPABILITIES"
          subtitle="Categorized engineering stack, frameworks, storage, and foundational systems"
          metadata="TAXONOMY // SYSTEM RUNTIMES"
        />

        {/* Interaction Guide Notice */}
        <div className="mb-6 pb-4 border-b border-dossier-border-subtle flex items-center justify-between font-mono text-[11px] text-dossier-muted">
          <div className="flex items-center gap-2">
            <Info className="w-3.5 h-3.5 text-dossier-accent" />
            <span>INTERACTION: HOVER, FOCUS (TAB), OR TAP TILES FOR DETAILED CAPABILITY SPECS</span>
          </div>
          <span className="hidden sm:inline">6 DOMAINS · 26 VERIFIED TOOLS</span>
        </div>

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
