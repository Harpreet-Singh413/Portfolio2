import React, { useState, useRef, useEffect, useId } from 'react';

interface TooltipProps {
  content: React.ReactNode;
  subtitle?: string;
  children: React.ReactElement;
  className?: string;
}

export const Tooltip: React.FC<TooltipProps> = ({
  content,
  subtitle,
  children,
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPinned, setIsPinned] = useState(false);
  const [positionClass, setPositionClass] = useState('bottom-full mb-2.5 left-1/2 -translate-x-1/2');
  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipId = useId();

  // Smart boundary detection to prevent overflow and navbar clipping
  const calculatePosition = () => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const tooltipWidth = 220;
    
    // Check vertical boundary (navbar is 64px)
    const showBelow = rect.top < 150;
    
    // Check horizontal boundary
    let horizAlign = 'left-1/2 -translate-x-1/2';
    if (rect.left - tooltipWidth / 2 < 12) {
      horizAlign = 'left-0 translate-x-0';
    } else if (rect.right + tooltipWidth / 2 > window.innerWidth - 12) {
      horizAlign = 'right-0 translate-x-0';
    }

    if (showBelow) {
      setPositionClass(`top-full mt-2.5 ${horizAlign}`);
    } else {
      setPositionClass(`bottom-full mb-2.5 ${horizAlign}`);
    }
  };

  const handleMouseEnter = () => {
    calculatePosition();
    setIsOpen(true);
  };

  const handleMouseLeave = () => {
    if (!isPinned) {
      setIsOpen(false);
    }
  };

  const handleClick = (e: React.MouseEvent | React.TouchEvent) => {
    e.stopPropagation();
    calculatePosition();
    // Clicking pins the tooltip open so it never closes unexpectedly on click
    setIsOpen(true);
    setIsPinned((prev) => !prev);
  };

  const handleFocus = () => {
    calculatePosition();
    setIsOpen(true);
  };

  const handleBlur = () => {
    setIsPinned(false);
    setIsOpen(false);
  };

  // Close on outside click or escape
  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e: MouseEvent | TouchEvent) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        setIsPinned(false);
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsPinned(false);
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('touchstart', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('touchstart', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div
      ref={triggerRef}
      className={`relative inline-flex items-center justify-center ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      onClick={handleClick}
      tabIndex={0}
      role="button"
      aria-expanded={isOpen}
      aria-describedby={isOpen ? tooltipId : undefined}
      aria-label={typeof content === 'string' ? content : undefined}
    >
      {children}

      {/* Floating Dossier Tooltip */}
      {isOpen && (
        <div
          id={tooltipId}
          role="tooltip"
          className={`absolute z-50 pointer-events-none min-w-[160px] max-w-[240px] px-3.5 py-2.5 bg-dossier-surface-elevated text-dossier-primary border border-dossier-border shadow-2xl rounded text-left ${positionClass}`}
          style={{ filter: 'drop-shadow(0 12px 20px rgba(0, 0, 0, 0.85))' }}
        >
          <div className="font-mono text-xs font-semibold text-dossier-primary flex items-center justify-between gap-2">
            <span>{content}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-dossier-accent shrink-0" />
          </div>
          {subtitle && (
            <div className="font-mono text-[11px] text-dossier-secondary mt-1 leading-tight">
              {subtitle}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
