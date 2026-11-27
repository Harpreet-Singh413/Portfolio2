import React, { useState } from 'react';
import type { SkillItem } from '../../data/skills';
import { TechIcon } from './TechIcon';
import { Tooltip } from '../ui/Tooltip';

interface IconTileProps {
  skill: SkillItem;
}

export const IconTile: React.FC<IconTileProps> = ({ skill }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <Tooltip
      content={skill.name}
      subtitle={skill.description}
      className="group focus:outline-none"
    >
      <div 
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        className="w-14 h-14 sm:w-16 sm:h-16 flex flex-col items-center justify-center p-3 bg-dossier-surface hover:bg-dossier-surface-elevated border transition-all duration-300 cursor-pointer select-none"
        style={{
          borderColor: isHovered ? `${skill.brandColor}99` : 'var(--border)',
          boxShadow: isHovered ? `0 0 16px ${skill.brandColor}26` : 'none',
        }}
      >
        {skill.iconType === 'svg' ? (
          <div 
            className="transition-all duration-300 transform group-hover:scale-110"
            style={{
              filter: isHovered ? 'none' : 'grayscale(100%) opacity(0.6) contrast(120%)',
            }}
          >
            <TechIcon id={skill.id} className="w-7 h-7 sm:w-8 sm:h-8" />
          </div>
        ) : (
          <span 
            className="font-mono text-xs sm:text-sm font-bold tracking-wider transition-all duration-300 transform group-hover:scale-110"
            style={{
              color: isHovered ? skill.brandColor : 'var(--text-muted)',
              textShadow: isHovered ? `0 0 8px ${skill.brandColor}66` : 'none',
            }}
          >
            {skill.glyphText || skill.name.slice(0, 3).toUpperCase()}
          </span>
        )}

        {/* Dynamic bottom indicator dot */}
        <span 
          className="w-1 h-1 rounded-full mt-1.5 transition-all duration-300"
          style={{
            backgroundColor: isHovered ? skill.brandColor : 'var(--border)',
            boxShadow: isHovered ? `0 0 6px ${skill.brandColor}` : 'none',
          }}
        />
      </div>
    </Tooltip>
  );
};
