/**
 * Navigation Bar Component
 * Class 12 CBSE Artificial Intelligence Project
 * 
 * Clean, accessible healthcare header with section links,
 * mobile drawer toggle, and CBSE Project Info modal trigger.
 */

import React, { useState } from 'react';
import { Activity, Bot, Menu, X, BookOpen, ShieldCheck, HelpCircle, FileText, Info } from 'lucide-react';

interface NavbarProps {
  onOpenProjectInfo: () => void;
  activeSection: string;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenProjectInfo, activeSection }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home', icon: Activity },
    { id: 'understanding', label: 'Understanding', icon: BookOpen },
    { id: 'types', label: 'Types', icon: FileText },
    { id: 'prevention', label: 'Prevention', icon: ShieldCheck },
    { id: 'myths', label: 'Myth vs Fact', icon: HelpCircle },
    { id: 'simplifier', label: 'Terms Simplifier', icon: BookOpen },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Bot, isSpecial: true },
  ];

  const scrollTo = (id: string) => {
    setMobileMenuOpen(false);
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
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-teal-100/80 shadow-xs transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">
          
          {/* Logo & Title */}
          <div 
            onClick={() => scrollTo('home')}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-sky-500 flex items-center justify-center text-white shadow-sm shadow-teal-500/20 group-hover:scale-105 transition-transform">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 group-hover:text-teal-700 transition-colors">
                  CANCER AWARENESS
                </span>
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-teal-50 text-teal-700 border border-teal-200">
                  AI ASSISTANT
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium hidden sm:block">
                Class 12 CBSE AI Capstone Project (Subject Code: 843)
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1">
            {navLinks.map((item) => {
              const Icon = item.icon;
              const isActive = activeSection === item.id;

              if (item.isSpecial) {
                return (
                  <button
                    key={item.id}
                    onClick={() => scrollTo(item.id)}
                    className="ml-2 flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 text-white font-semibold text-sm shadow-sm shadow-teal-600/20 hover:from-teal-700 hover:to-sky-700 active:scale-95 transition-all cursor-pointer"
                  >
                    <Icon className="w-4 h-4" />
                    <span>AI Assistant</span>
                    <span className="w-2 h-2 rounded-full bg-teal-200 animate-pulse" />
                  </button>
                );
              }

              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                    isActive
                      ? 'text-teal-700 bg-teal-50 font-semibold'
                      : 'text-slate-600 hover:text-teal-700 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4 text-slate-400 group-hover:text-teal-600" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Project Details Modal Trigger & Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenProjectInfo}
              className="hidden sm:flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors cursor-pointer"
              title="View & Print Complete CBSE Class 12 AI Project Report & Logbook"
            >
              <Info className="w-3.5 h-3.5 text-teal-600" />
              <span>Project Logbook</span>
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100 focus:outline-hidden"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="xl:hidden border-b border-teal-100 bg-white px-4 pt-2 pb-5 shadow-lg space-y-1">
          <div className="pb-2 border-b border-slate-100 mb-2">
            <p className="text-xs text-slate-500 font-medium">
              CBSE Class 12 AI Capstone (Subject Code: 843)
            </p>
          </div>
          {navLinks.map((item) => {
            const Icon = item.icon;
            if (item.isSpecial) {
              return (
                <button
                  key={item.id}
                  onClick={() => scrollTo(item.id)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-teal-600 text-white font-semibold text-sm cursor-pointer shadow-xs"
                >
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4" />
                    <span>Gemini AI Knowledge Assistant</span>
                  </div>
                  <span className="w-2 h-2 rounded-full bg-teal-200" />
                </button>
              );
            }
            return (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left text-sm font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-800 transition-colors cursor-pointer"
              >
                <Icon className="w-4 h-4 text-teal-600" />
                <span>{item.label}</span>
              </button>
            );
          })}
          <div className="pt-2 border-t border-slate-100">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenProjectInfo();
              }}
              className="w-full flex items-center justify-center gap-1.5 py-2 text-xs font-semibold text-teal-700 bg-teal-50 rounded-lg cursor-pointer"
            >
              <Info className="w-3.5 h-3.5" />
              <span>CBSE Project Report &amp; Logbook</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
