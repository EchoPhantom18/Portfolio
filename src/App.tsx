import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-[#050505] text-neutral-100 selection:bg-amber-500/30 selection:text-amber-200 overflow-x-hidden font-sans">
      {/* Floating Centered Navigation Bar */}
      <Navbar />

      {/* Main Content Flow */}
      <main className="relative z-10">
        {/* 1. HERO SECTION */}
        <HeroSection />

        {/* 2. ABOUT SECTION */}
        <AboutSection />

        {/* 3. SKILLS SECTION */}
        <SkillsSection />

        {/* 4. EXPERIENCE & EDUCATION SECTION */}
        <ExperienceSection />

        {/* 5. PROJECTS / WORKS SECTION */}
        <ProjectsSection />

        {/* 6. CONTACT SECTION */}
        <ContactSection />
      </main>

      {/* Minimal Footer */}
      <Footer />
    </div>
  );
};

export default App;
