/**
 * Section 5: Myth vs Fact
 * Class 12 CBSE Artificial Intelligence School Project
 * 
 * Busts widespread cancer misconceptions with verified scientific explanations.
 * Interactive toggle allows students & visitors to test their knowledge.
 */

import React, { useState } from 'react';
import { MYTHS_AND_FACTS } from '../data/cancerData.ts';
import { HelpCircle, CheckCircle, XCircle, ChevronDown, ChevronUp, Sparkles } from 'lucide-react';

export const MythVsFact: React.FC = () => {
  // Store expanded states for cards (default all open or toggleable)
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const toggleCard = (id: number) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section id="myths" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5 text-teal-600" />
            <span>Debunking Misinformation</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Cancer Myths vs. Scientific Facts
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Fear and misconceptions often cause delays in seeking diagnosis and treatment. As part of our CBSE AI awareness initiative, here is what peer-reviewed medical science actually says.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {MYTHS_AND_FACTS.map((item) => {
            const isExpanded = expandedId === item.id;

            return (
              <div
                key={item.id}
                className="rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-teal-200 transition-all overflow-hidden flex flex-col justify-between"
              >
                {/* Myth Header */}
                <div className="p-5 sm:p-6">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 mt-0.5">
                      <XCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-rose-700 block mb-1">
                        Common Myth #{item.id}
                      </span>
                      <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug">
                        "{item.myth}"
                      </h3>
                    </div>
                  </div>

                  {/* Fact Box */}
                  <div className="mt-4 p-4 rounded-xl bg-emerald-50/70 border border-emerald-200/70">
                    <div className="flex items-start gap-2.5">
                      <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="text-xs font-extrabold uppercase tracking-wide text-emerald-800 block mb-0.5">
                          Verified Medical Fact
                        </span>
                        <p className="text-sm font-semibold text-emerald-950 leading-relaxed">
                          {item.fact}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Scientific Explanation (collapsible or always visible) */}
                  {isExpanded && (
                    <div className="mt-4 pt-3 border-t border-slate-100">
                      <span className="text-xs font-bold uppercase tracking-wider text-teal-800 flex items-center gap-1 mb-1">
                        <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                        Scientific Biological Reason:
                      </span>
                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {item.scientificReason}
                      </p>
                    </div>
                  )}
                </div>

                {/* Toggle Footer */}
                <button
                  onClick={() => toggleCard(item.id)}
                  className="w-full py-2.5 px-6 bg-slate-50 hover:bg-slate-100 border-t border-slate-100 text-xs font-semibold text-slate-600 hover:text-teal-700 flex items-center justify-between transition-colors cursor-pointer"
                >
                  <span>{isExpanded ? 'Hide Scientific Reason' : 'Read Full Scientific Explanation'}</span>
                  {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                </button>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
