import React, { useEffect, useRef } from 'react';
import { X, FileDown, ExternalLink } from 'lucide-react';
import { siteConfig } from '../../data/site';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  activeSection: string;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  activeSection,
}) => {
  const menuRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Lock body scroll and set focus
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      closeButtonRef.current?.focus();
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Focus trap
  useEffect(() => {
    const menuElement = menuRef.current;
    if (!isOpen || !menuElement) return;

    const focusableElements = menuElement.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          lastElement.focus();
          e.preventDefault();
        }
      } else {
        if (document.activeElement === lastElement) {
          firstElement.focus();
          e.preventDefault();
        }
      }
    };

    menuElement.addEventListener('keydown', handleTab);
    return () => menuElement.removeEventListener('keydown', handleTab);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Navigation Menu"
      className="fixed inset-0 z-50 flex flex-col bg-dossier-bg lg:hidden"
      ref={menuRef}
    >
      {/* Top Bar with Brand & Close Button */}
      <div className="flex items-center justify-between px-6 h-16 border-b border-dossier-border-subtle">
        <a
          href="#"
          onClick={() => {
            onClose();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-mono text-sm tracking-wider font-semibold text-dossier-primary"
        >
          HARPREET SINGH <span className="text-dossier-accent">// SWE</span>
        </a>

        <button
          ref={closeButtonRef}
          onClick={onClose}
          aria-label="Close menu"
          className="p-2 text-dossier-secondary hover:text-dossier-primary border border-dossier-border hover:border-dossier-accent transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Nav Links */}
      <div className="flex-1 flex flex-col justify-between px-6 py-8 overflow-y-auto">
        <nav className="flex flex-col space-y-4">
          <div className="font-mono text-xs text-dossier-muted tracking-widest-tech uppercase mb-2">
            // INDEX NAVIGATION
          </div>
          {siteConfig.navItems.map((item, index) => {
            const isActive = activeSection === item.href.replace('#', '');
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center justify-between py-3 border-b border-dossier-border-subtle/60 text-lg font-medium transition-colors ${
                  isActive ? 'text-dossier-accent' : 'text-dossier-primary hover:text-dossier-accent'
                }`}
              >
                <span>{item.label}</span>
                <span className="font-mono text-xs text-dossier-muted">
                  0{index + 1}
                </span>
              </a>
            );
          })}
        </nav>

        {/* Bottom Actions */}
        <div className="pt-8 flex flex-col gap-4 border-t border-dossier-border-subtle">
          <a
            href={siteConfig.resume.path}
            download={siteConfig.resume.downloadName}
            onClick={onClose}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 font-mono text-xs uppercase tracking-wider bg-dossier-primary text-dossier-bg font-semibold hover:bg-white transition-colors"
          >
            <FileDown className="w-4 h-4" />
            Download Resume (PDF)
          </a>

          <div className="flex items-center justify-between pt-2 text-xs font-mono text-dossier-muted">
            <span>LOCATION: JAMSHEDPUR, IN</span>
            <a
              href={siteConfig.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-dossier-accent"
            >
              GITHUB <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
