import { useState, useEffect } from 'react';

export function useScrollSpy(sectionIds: string[], offset: number = 180): string {
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const handleScroll = () => {
      // If user is scrolled to the bottom of the page, highlight the last nav section
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 60) {
        if (sectionIds.length > 0) {
          setActiveSection(sectionIds[sectionIds.length - 1]);
        }
        return;
      }

      // Check first section to see if we are still above in Hero
      const firstElement = sectionIds.length > 0 ? document.getElementById(sectionIds[0]) : null;
      if (firstElement) {
        const firstRect = firstElement.getBoundingClientRect();
        if (firstRect.top > offset) {
          setActiveSection('');
          return;
        }
      } else if (window.scrollY < offset) {
        setActiveSection('');
        return;
      }

      // Find which section currently encompasses the offset line
      let currentSection = '';
      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= offset && rect.bottom > offset) {
            currentSection = id;
            break;
          }
        }
      }

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [sectionIds, offset]);

  return activeSection;
}
