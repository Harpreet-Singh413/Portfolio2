import React, { useState } from 'react';
import { Menu, FileDown, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../../data/site';
import { useScrollSpy } from '../../lib/useScrollSpy';
import { MobileMenu } from './MobileMenu';

const NAV_SECTION_IDS = siteConfig.navItems.map((item) => item.href.replace('#', ''));

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const activeSection = useScrollSpy(NAV_SECTION_IDS);

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-dossier-bg/90 backdrop-blur-md border-b border-dossier-border-subtle transition-all duration-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 h-16 flex items-center justify-between">
          
          {/* Identity Stamp / Back to Hero */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="group flex items-center gap-2.5 font-mono text-xs sm:text-sm font-semibold tracking-wider text-dossier-primary hover:text-white transition-colors"
            aria-label="Harpreet Singh - Return to top"
          >
            <span className="w-2 h-2 rounded-full bg-dossier-accent animate-pulse" />
            <span className="tracking-widest">HARPREET SINGH</span>
            <span className="hidden sm:inline-block font-mono text-[11px] text-dossier-muted group-hover:text-dossier-secondary">
              // SWE
            </span>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-7" aria-label="Main Navigation">
            {siteConfig.navItems.map((item) => {
              const id = item.href.replace('#', '');
              const isActive = activeSection === id;

              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={`relative font-mono text-xs tracking-wider uppercase transition-colors duration-150 py-1 ${
                    isActive
                      ? 'text-dossier-primary font-medium'
                      : 'text-dossier-secondary hover:text-dossier-primary'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-dossier-accent" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right Actions: Resume Button & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <a
              href={siteConfig.resume.path}
              download={siteConfig.resume.downloadName}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 font-mono text-xs uppercase tracking-wider font-medium text-dossier-primary hover:text-white bg-dossier-surface hover:bg-dossier-surface-elevated border border-dossier-border hover:border-dossier-accent transition-all duration-150"
              aria-label="Download Resume PDF"
            >
              <FileDown className="w-3.5 h-3.5 text-dossier-accent" />
              <span>Resume</span>
              <ArrowUpRight className="w-3 h-3 text-dossier-muted" />
            </a>

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 text-dossier-secondary hover:text-dossier-primary border border-dossier-border hover:border-dossier-accent transition-colors"
              aria-expanded={mobileMenuOpen}
              aria-label="Open Navigation Menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Accessible Mobile Menu Modal */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        activeSection={activeSection}
      />
    </>
  );
};
