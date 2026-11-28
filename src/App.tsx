import React, { Suspense, lazy } from 'react';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Skills } from './components/sections/Skills';
import { Projects } from './components/sections/Projects';
import { Education } from './components/sections/Education';
import { Experience } from './components/sections/Experience';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';

// Code-split 3D background so initial DOM paint is instantaneous
const Dossier3DBackground = lazy(() =>
  import('./components/ui/Dossier3DBackground').then((m) => ({ default: m.Dossier3DBackground }))
);

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-dossier-bg text-dossier-primary selection:bg-dossier-accent selection:text-dossier-bg">
      {/* 3D Digital Topology & Network Constellation Canvas */}
      <Suspense fallback={null}>
        <Dossier3DBackground />
      </Suspense>

      {/* Persistent Accessible Navigation (Not a section) */}
      <Navbar />

      {/* Exactly 8 Primary Sections in PRD Specified Order */}
      <main id="main-content" className="relative z-10">
        {/* 1. Hero */}
        <Hero />

        {/* 2. About */}
        <About />

        {/* 3. Skills */}
        <Skills />

        {/* 4. Projects */}
        <Projects />

        {/* 5. Education */}
        <Education />

        {/* 6. Experience */}
        <Experience />

        {/* 7. Contact */}
        <Contact />
      </main>

      {/* 8. Footer */}
      <Footer />
    </div>
  );
};

export default App;
