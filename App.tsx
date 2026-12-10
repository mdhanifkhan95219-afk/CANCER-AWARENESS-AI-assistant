/**
 * Cancer Awareness AI Assistant - Main Application
 * Class 12 CBSE Artificial Intelligence Capstone Project (Subject Code: 843)
 *
 * Sections:
 * 1. Home (Hero, SDG 3 & 4 alignment & Awareness Importance)
 * 2. Understanding Cancer (Normal vs Cancer cells, Tumors, Metastasis)
 * 3. Types of Cancer (Breast, Lung, Blood, Skin, Cervical)
 * 4. Risk Factors & Prevention (Tobacco, Infections, UV, Genetics)
 * 5. Myth vs Fact (Debunking common misconceptions)
 * 6. Medical Terms Simplifier (Simple meaning, scientific reason, example)
 * 7. Gemini AI Knowledge Assistant (Conversational Q&A via Google Gemini Flash)
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar.tsx';
import { HeroSection } from './components/HeroSection.tsx';
import { UnderstandingCancer } from './components/UnderstandingCancer.tsx';
import { CancerTypes } from './components/CancerTypes.tsx';
import { RiskFactorsAndPrevention } from './components/RiskFactorsAndPrevention.tsx';
import { MythVsFact } from './components/MythVsFact.tsx';
import { TermsSimplifier } from './components/TermsSimplifier.tsx';
import { AiAssistant } from './components/AiAssistant.tsx';
import { Footer } from './components/Footer.tsx';
import { ProjectInfoModal } from './components/ProjectInfoModal.tsx';

export default function App() {
  const [isProjectInfoOpen, setIsProjectInfoOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Track active section on scroll for navbar highlights
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'understanding', 'types', 'prevention', 'myths', 'simplifier', 'ai-assistant'];
      const scrollPosition = window.scrollY + 200;

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-slate-900 selection:bg-teal-100 selection:text-teal-900">
      
      {/* 1. Header Navigation Bar */}
      <div className="no-print">
        <Navbar
          onOpenProjectInfo={() => setIsProjectInfoOpen(true)}
          activeSection={activeSection}
        />
      </div>

      {/* Main Content Sections */}
      <main className="flex-1 no-print">
        {/* Section 1: Home */}
        <HeroSection
          onGoToAssistant={() => scrollToSection('ai-assistant')}
          onExploreGuide={() => scrollToSection('understanding')}
        />

        {/* Section 2: Understanding Cancer */}
        <UnderstandingCancer />

        {/* Section 3: Types of Cancer */}
        <CancerTypes />

        {/* Section 4: Risk Factors & Prevention */}
        <RiskFactorsAndPrevention />

        {/* Section 5: Myth vs Fact */}
        <MythVsFact />

        {/* Section 6: Medical Terms Simplifier */}
        <TermsSimplifier />

        {/* Section 7: Gemini AI Knowledge Assistant */}
        <AiAssistant />
      </main>

      {/* Footer */}
      <div className="no-print">
        <Footer />
      </div>

      {/* CBSE Class 12 AI Project Documentation & Printable Logbook Modal */}
      <ProjectInfoModal
        isOpen={isProjectInfoOpen}
        onClose={() => setIsProjectInfoOpen(false)}
      />

    </div>
  );
}
