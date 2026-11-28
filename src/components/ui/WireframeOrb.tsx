import React from 'react';

interface WireframeOrbProps {
  className?: string;
  size?: number;
  glowColor?: string;
}

export const WireframeOrb: React.FC<WireframeOrbProps> = ({
  className = '',
  size = 56,
  glowColor = '#00E588',
}) => {
  return (
    <div
      className={`relative flex items-center justify-center shrink-0 ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      {/* Ambient Radial Core Glow */}
      <div
        className="absolute inset-0 rounded-full blur-md opacity-25 pointer-events-none"
        style={{ backgroundColor: glowColor }}
      />

      <svg
        viewBox="0 0 100 100"
        className="w-full h-full text-dossier-accent select-none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer Circular Boundary */}
        <circle
          cx="50"
          cy="50"
          r="46"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.4"
          strokeDasharray="3 3"
        />

        {/* Outer Tilted Orbit Ring 1 */}
        <ellipse
          cx="50"
          cy="50"
          rx="48"
          ry="18"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeOpacity="0.6"
          className="animate-[spin_12s_linear_infinite] origin-center"
        />

        {/* Outer Tilted Orbit Ring 2 (Counter-Rotating) */}
        <ellipse
          cx="50"
          cy="50"
          rx="48"
          ry="22"
          stroke="currentColor"
          strokeWidth="0.9"
          strokeOpacity="0.35"
          transform="rotate(60 50 50)"
          className="animate-[spin_16s_linear_infinite_reverse] origin-center"
        />

        {/* Latitude Lines */}
        <ellipse
          cx="50"
          cy="50"
          rx="40"
          ry="32"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.3"
        />
        <ellipse
          cx="50"
          cy="50"
          rx="42"
          ry="16"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.35"
        />
        <line
          x1="8"
          y1="50"
          x2="92"
          y2="50"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.5"
        />

        {/* Longitude Lines */}
        <ellipse
          cx="50"
          cy="50"
          rx="18"
          ry="44"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.35"
        />
        <ellipse
          cx="50"
          cy="50"
          rx="32"
          ry="43"
          stroke="currentColor"
          strokeWidth="0.8"
          strokeOpacity="0.25"
        />
        <line
          x1="50"
          y1="6"
          x2="50"
          y2="94"
          stroke="currentColor"
          strokeWidth="1"
          strokeOpacity="0.5"
        />

        {/* Center Pulsing Specular Data Star */}
        <circle
          cx="50"
          cy="50"
          r="3"
          fill="currentColor"
          className="animate-ping origin-center opacity-75"
        />
        <circle cx="50" cy="50" r="2.5" fill="#FFFFFF" />

        {/* 4-Point Sparkle Crosshairs */}
        <path
          d="M50 42 L51.5 48.5 L58 50 L51.5 51.5 L50 58 L48.5 51.5 L42 50 L48.5 48.5 Z"
          fill="currentColor"
          fillOpacity="0.8"
        />
      </svg>
    </div>
  );
};
