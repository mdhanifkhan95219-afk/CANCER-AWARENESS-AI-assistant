/**
 * Section 2: Understanding Cancer
 * Class 12 CBSE Artificial Intelligence School Project
 * 
 * Explains:
 * 1. Meaning of cancer (DNA mutation & loss of regulation)
 * 2. Normal cells vs Cancer cells (interactive comparison table)
 * 3. Uncontrolled cell growth (cell cycle checkpoint breakdown)
 * 4. Benign vs Malignant tumors (side-by-side contrast)
 * 5. Metastasis mechanism (step-by-step visual roadmap)
 */

import React, { useState } from 'react';
import { CELL_COMPARISONS, TUMOR_COMPARISONS } from '../data/cancerData.ts';
import { CheckCircle2, XCircle, ArrowRight, Dna, ShieldAlert, GitCommit, Layers } from 'lucide-react';

export const UnderstandingCancer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'comparison' | 'tumors' | 'metastasis'>('comparison');

  return (
    <section id="understanding" className="py-16 md:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
            <Dna className="w-3.5 h-3.5 text-teal-600" />
            <span>Cellular Biology Fundamentals</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Understanding Cancer
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            At its core, cancer is not a single disease, but a broad collection of more than 200 related disorders characterized by one common failure: <strong className="text-slate-900 font-semibold">uncontrolled, abnormal cell division</strong>.
          </p>
        </div>

        {/* 1. What is Cancer & Uncontrolled Cell Growth Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          
          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-teal-50/40 border border-teal-100 shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center font-bold text-sm">
                01
              </div>
              <h3 className="text-xl font-bold text-slate-900">What is Cancer?</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              Every organ in the human body is constructed from trillions of microscopic cells. In a healthy body, cells divide to form new cells only when the body needs them to replace old or damaged cells.
            </p>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              <strong className="text-teal-800 font-semibold">Cancer occurs</strong> when specific genes regulating cell division (proto-oncogenes and tumor-suppressor genes) suffer permanent DNA mutations. As a result, damaged cells survive when they should undergo apoptosis, and new cells form when they are not needed.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-gradient-to-br from-slate-50 to-sky-50/40 border border-sky-100 shadow-xs">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-9 h-9 rounded-xl bg-sky-600 text-white flex items-center justify-center font-bold text-sm">
                02
              </div>
              <h3 className="text-xl font-bold text-slate-900">Uncontrolled Cell Growth</h3>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              In normal biology, cellular division is tightly governed by <strong className="text-slate-800 font-semibold">cell cycle checkpoints</strong> (G1/S, G2/M). If DNA damage is detected, protein p53 arrests the cycle to repair DNA or triggers programmed cell death.
            </p>
            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
              In cancer, these molecular brakes fail. The mutated cells continue to replicate at an accelerated rate, ignoring <strong className="text-sky-800 font-semibold">contact inhibition</strong> (the natural rule that tells cells to stop growing once touching their neighbors). This accumulation leads to a tumor mass.
            </p>
          </div>

        </div>

        {/* Interactive Tab Navigation */}
        <div className="mt-12 flex flex-wrap gap-2 border-b border-slate-200 pb-3">
          <button
            onClick={() => setActiveTab('comparison')}
            className={`px-4 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'comparison'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <GitCommit className="w-4 h-4" />
            <span>Normal Cells vs. Cancer Cells</span>
          </button>

          <button
            onClick={() => setActiveTab('tumors')}
            className={`px-4 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'tumors'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Benign vs. Malignant Tumors</span>
          </button>

          <button
            onClick={() => setActiveTab('metastasis')}
            className={`px-4 py-2.5 rounded-xl font-bold text-sm transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'metastasis'
                ? 'bg-teal-600 text-white shadow-sm'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            <span>How Cancer Spreads (Metastasis)</span>
          </button>
        </div>

        {/* Tab 1: Normal Cells vs Cancer Cells */}
        {activeTab === 'comparison' && (
          <div className="mt-8 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="p-4 sm:p-6 bg-slate-50 border-b border-slate-200">
              <h3 className="text-lg font-bold text-slate-900">
                Cellular Comparison: Healthy Biology vs. Malignant Proliferation
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                A key topic in Class 12 CBSE Biology & Artificial Intelligence datasets.
              </p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-100/70 border-b border-slate-200 text-slate-700">
                    <th className="py-3.5 px-4 font-bold w-1/4">Biological Feature</th>
                    <th className="py-3.5 px-4 font-bold text-emerald-800 bg-emerald-50/50 w-[37.5%]">
                      Normal Cell (Controlled)
                    </th>
                    <th className="py-3.5 px-4 font-bold text-rose-800 bg-rose-50/50 w-[37.5%]">
                      Cancer Cell (Deregulated)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {CELL_COMPARISONS.map((row, idx) => (
                    <tr key={idx} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-4 px-4 font-semibold text-slate-800 bg-slate-50/30">
                        {row.feature}
                      </td>
                      <td className="py-4 px-4 text-slate-600 bg-emerald-50/20">
                        <div className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{row.normalCell}</span>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-slate-600 bg-rose-50/20">
                        <div className="flex items-start gap-2">
                          <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                          <span>{row.cancerCell}</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Benign vs Malignant Tumors */}
        {activeTab === 'tumors' && (
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Benign Tumor Card */}
            <div className="p-6 rounded-2xl bg-emerald-50/50 border border-emerald-200 shadow-xs">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase mb-3">
                Non-Cancerous
              </div>
              <h3 className="text-2xl font-bold text-emerald-950">Benign Tumor</h3>
              <p className="mt-2 text-sm text-emerald-800 leading-relaxed">
                A localized, non-invasive growth. While it may form a lump or cause pressure, it does not spread to other tissues or invade surrounding organs.
              </p>

              <div className="mt-6 space-y-3">
                {TUMOR_COMPARISONS.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white/80 border border-emerald-100">
                    <span className="text-xs font-bold text-emerald-900 block">{item.characteristic}</span>
                    <span className="text-sm text-slate-700 mt-0.5 block">{item.benignTumor}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Malignant Tumor Card */}
            <div className="p-6 rounded-2xl bg-rose-50/50 border border-rose-200 shadow-xs">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-bold uppercase mb-3">
                Cancerous & Invasive
              </div>
              <h3 className="text-2xl font-bold text-rose-950">Malignant Tumor</h3>
              <p className="mt-2 text-sm text-rose-800 leading-relaxed">
                An aggressive, uncontrolled growth that invades nearby healthy tissues and can enter blood or lymph vessels to form distant secondary tumors.
              </p>

              <div className="mt-6 space-y-3">
                {TUMOR_COMPARISONS.map((item, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-white/80 border border-rose-100">
                    <span className="text-xs font-bold text-rose-900 block">{item.characteristic}</span>
                    <span className="text-sm text-slate-700 mt-0.5 block">{item.malignantTumor}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* Tab 3: Metastasis Mechanism */}
        {activeTab === 'metastasis' && (
          <div className="mt-8 p-6 sm:p-8 rounded-2xl bg-slate-900 text-white shadow-md">
            <div className="max-w-3xl">
              <span className="text-xs font-bold tracking-wider uppercase text-teal-400">
                Pathological Progression
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold mt-1 text-white">
                How Metastasis Works: The 5-Step Journey
              </h3>
              <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
                Metastasis (pronounced <em>meh-TAS-tuh-sis</em>) is the biological process where cancer cells break free from the primary tumor and spread to distant organs. It is the primary reason why early cancer detection is critical before metastasis begins.
              </p>
            </div>

            {/* Step-by-step visual roadmap */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              
              <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                <div className="text-teal-400 font-extrabold text-sm mb-1">Step 01</div>
                <h4 className="font-bold text-white text-base">Invasion</h4>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Cancer cells secrete matrix metalloproteinases that dissolve the surrounding basement membrane.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                <div className="text-teal-400 font-extrabold text-sm mb-1">Step 02</div>
                <h4 className="font-bold text-white text-base">Intravasation</h4>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Cells penetrate the endothelial walls of nearby blood capillaries or lymphatic channels.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                <div className="text-teal-400 font-extrabold text-sm mb-1">Step 03</div>
                <h4 className="font-bold text-white text-base">Circulation</h4>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Circulating tumor cells (CTCs) travel through the bloodstream while dodging immune killer cells.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                <div className="text-teal-400 font-extrabold text-sm mb-1">Step 04</div>
                <h4 className="font-bold text-white text-base">Extravasation</h4>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  The cell lodges in the microvasculature of a distant organ (such as lung, liver, or bone) and exits.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-800 border border-slate-700">
                <div className="text-teal-400 font-extrabold text-sm mb-1">Step 05</div>
                <h4 className="font-bold text-white text-base">Colonization</h4>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  The cell triggers angiogenesis (growing new blood vessels) to establish a secondary tumor.
                </p>
              </div>

            </div>

            <div className="mt-6 pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span>Primary Site (e.g. Breast/Colon)</span>
              <ArrowRight className="w-4 h-4 text-teal-400" />
              <span>Distant Secondary Metastasis (e.g. Lungs/Liver/Bones)</span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
