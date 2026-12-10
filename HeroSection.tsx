/**
 * Home Hero Section Component
 * Class 12 CBSE Artificial Intelligence School Project
 * 
 * Introduces the project objective, highlights the critical
 * role of public cancer awareness, and provides direct access to the AI.
 */

import React from 'react';
import { Bot, ArrowRight, ShieldCheck, HeartPulse, Sparkles, BookOpen, AlertCircle } from 'lucide-react';

interface HeroSectionProps {
  onGoToAssistant: () => void;
  onExploreGuide: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onGoToAssistant, onExploreGuide }) => {
  return (
    <section id="home" className="relative pt-8 pb-16 md:pt-14 md:pb-24 overflow-hidden bg-gradient-to-b from-teal-50/50 via-white to-slate-50 border-b border-teal-100/60">
      
      {/* Decorative subtle medical background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none overflow-hidden opacity-40">
        <div className="absolute -top-24 right-10 w-96 h-96 bg-teal-200/40 rounded-full blur-3xl" />
        <div className="absolute top-36 -left-20 w-80 h-80 bg-sky-200/40 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Badges */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100/80 border border-teal-300 text-teal-800 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>CBSE Class 12 AI • Code 843</span>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-100/80 border border-sky-300 text-sky-800 text-xs font-semibold">
            <HeartPulse className="w-3.5 h-3.5 text-sky-600" />
            <span>SDG 3: Good Health &amp; SDG 4: Quality Education</span>
          </div>
        </div>

        {/* Main Heading & Intro */}
        <div className="max-w-4xl">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight md:leading-tight">
            Empowering Lives Through{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 via-sky-600 to-teal-700">
              Cancer Awareness
            </span>{' '}
            & Generative AI
          </h1>

          <p className="mt-5 text-base sm:text-lg md:text-xl text-slate-600 leading-relaxed font-normal">
            Welcome to the <strong className="text-slate-800 font-semibold">Cancer Awareness AI Assistant</strong>. 
            Cancer is one of the most critical health challenges of our time, yet between <strong className="text-teal-700 font-semibold">30% to 50%</strong> of cases are entirely preventable. 
            Early detection transforms cancer from a feared mystery into a treatable condition. Explore curated biology lessons, test common myths, simplify complex terms, and consult our verified AI tutor.
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <button
              onClick={onGoToAssistant}
              className="flex items-center justify-center gap-3 px-6 py-3.5 rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 hover:from-teal-700 hover:to-sky-700 text-white font-bold text-base shadow-lg shadow-teal-600/25 active:scale-98 transition-all cursor-pointer"
            >
              <Bot className="w-5 h-5" />
              <span>Ask the Gemini AI Assistant</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>

            <button
              onClick={onExploreGuide}
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 font-bold text-base border border-slate-200 shadow-xs active:scale-98 transition-all cursor-pointer"
            >
              <BookOpen className="w-5 h-5 text-teal-600" />
              <span>Explore Educational Guide</span>
            </button>
          </div>

          {/* Medical Safety Banner */}
          <div className="mt-8 p-3.5 rounded-xl bg-amber-50/80 border border-amber-200/80 flex items-start gap-3 text-amber-900 text-xs sm:text-sm">
            <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <p className="leading-snug">
              <strong className="font-semibold">Educational Project Notice (Subject Code 843):</strong> This website is an educational Capstone project built under the CBSE Class 12 AI curriculum (SDG 3 &amp; SDG 4 aligned). It spreads public health literacy and is <strong className="font-semibold">not a medical diagnostic tool</strong>. Never use this site to self-diagnose or replace professional medical advice.
            </p>
          </div>
        </div>

        {/* 4 Key Pillar Highlight Cards */}
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          
          <div className="p-5 rounded-2xl bg-white border border-teal-100/90 shadow-sm hover:border-teal-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center mb-3">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">30%–50% Preventable</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Lifestyle choices, avoiding tobacco, UV protection, and vaccines can prevent nearly half of all cancers.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-sky-100/90 shadow-sm hover:border-sky-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-3">
              <HeartPulse className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Early Detection Saves Lives</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Detecting cancers at Stage 1 offers survival rates exceeding 90% in breast, cervical, and skin cancers.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-emerald-100/90 shadow-sm hover:border-emerald-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-3">
              <BookOpen className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">Evidence-Based Biology</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Demystifying cell growth, genetics, and treatments using trusted WHO and ICMR guidelines.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-white border border-indigo-100/90 shadow-sm hover:border-indigo-300 transition-colors">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
              <Bot className="w-5 h-5" />
            </div>
            <h3 className="font-bold text-slate-900 text-base">AI Knowledge Tutor</h3>
            <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
              Powered by Google Gemini Flash (Free Tier) to simplify medical literature into plain student-friendly English.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
