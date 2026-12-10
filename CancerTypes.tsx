/**
 * Section 3: Types of Cancer
 * Class 12 CBSE Artificial Intelligence School Project
 * 
 * Provides clear educational profiles for:
 * - Breast Cancer
 * - Lung Cancer
 * - Blood Cancer (Leukemia & Lymphoma)
 * - Skin Cancer (Melanoma & Non-Melanoma)
 * - Cervical Cancer
 */

import React, { useState } from 'react';
import { CANCER_TYPES } from '../data/cancerData.ts';
import { ShieldCheck, AlertTriangle, Eye, Sparkles } from 'lucide-react';

export const CancerTypes: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>('all');

  const filteredTypes = selectedId === 'all' 
    ? CANCER_TYPES 
    : CANCER_TYPES.filter(item => item.id === selectedId);

  return (
    <section id="types" className="py-16 md:py-24 bg-slate-50 border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-teal-600" />
              <span>Pathological Classifications</span>
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Major Types of Cancer
            </h2>
            <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
              While cancer can initiate in almost any of the 200+ specialized cell types in the human body, understanding these five widespread forms is central to public health awareness.
            </p>
          </div>

          {/* Type Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedId('all')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                selectedId === 'all'
                  ? 'bg-teal-700 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
              }`}
            >
              All (5)
            </button>
            {CANCER_TYPES.map(type => (
              <button
                key={type.id}
                onClick={() => setSelectedId(type.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  selectedId === type.id
                    ? 'bg-teal-700 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {type.name.split(' (')[0]}
              </button>
            ))}
          </div>
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTypes.map((cancer) => (
            <div
              key={cancer.id}
              className="flex flex-col justify-between p-6 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:shadow-md hover:border-teal-200 transition-all"
            >
              <div>
                {/* Header Badge & Title */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className={`inline-block text-xs font-bold px-2.5 py-1 rounded-full border ${cancer.badgeColor}`}>
                    {cancer.organ}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {cancer.name}
                </h3>

                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {cancer.overview}
                </p>

                {/* Common Signs Box */}
                <div className="mt-5 p-4 rounded-xl bg-amber-50/60 border border-amber-200/60">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900 mb-2">
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                    <span>Common Signs to Note:</span>
                  </div>
                  <ul className="space-y-1.5">
                    {cancer.commonSigns.map((sign, idx) => (
                      <li key={idx} className="text-xs text-slate-700 flex items-start gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-1.5 shrink-0" />
                        <span>{sign}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Screening & Prevention */}
                <div className="mt-4 p-4 rounded-xl bg-teal-50/60 border border-teal-200/60">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-teal-900 mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
                    <span>Screening & Prevention:</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {cancer.screeningAndPrevention}
                  </p>
                </div>
              </div>

              {/* Key Scientific Fact Footer */}
              <div className="mt-5 pt-4 border-t border-slate-100 flex items-start gap-2 text-xs text-slate-500">
                <Eye className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span><strong className="text-slate-700">Did you know?</strong> {cancer.keyFacts}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
