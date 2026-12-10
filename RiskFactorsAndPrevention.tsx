/**
 * Section 4: Risk Factors and Prevention
 * Class 12 CBSE Artificial Intelligence School Project
 * 
 * Details:
 * 1. Tobacco use & carcinogens
 * 2. Certain oncogenic infections (HPV, Hep B/C, H. pylori)
 * 3. UV & environmental radiation
 * 4. Age and genetic family history
 * 5. General prevention & screening awareness guidelines
 */

import React from 'react';
import { RISK_FACTORS } from '../data/cancerData.ts';
import { ShieldCheck, Sparkles, Cigarette, Flame, Sun, Users, Activity } from 'lucide-react';

export const RiskFactorsAndPrevention: React.FC = () => {
  const getRiskIcon = (id: string) => {
    switch (id) {
      case 'tobacco':
        return Cigarette;
      case 'infections':
        return Activity;
      case 'uv-radiation':
        return Sun;
      case 'genetics-age':
        return Users;
      default:
        return Flame;
    }
  };

  return (
    <section id="prevention" className="py-16 md:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
            <span>Preventative Oncology</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Risk Factors & Prevention
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            According to the <strong className="text-slate-800 font-semibold">World Health Organization (WHO)</strong>, at least one-third of all cancer cases can be prevented by modifying or avoiding key risk factors and adopting healthy daily habits.
          </p>
        </div>

        {/* 5 Risk Factors Cards */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {RISK_FACTORS.map((risk) => {
            const Icon = getRiskIcon(risk.id);
            return (
              <div
                key={risk.id}
                className="p-6 rounded-2xl bg-slate-50/70 border border-slate-200 shadow-xs hover:border-teal-200 hover:bg-slate-50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 bg-white px-2.5 py-1 rounded-md border border-slate-200">
                      {risk.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900">
                    {risk.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {risk.description}
                  </p>
                </div>

                <div className="mt-5 p-3.5 rounded-xl bg-emerald-50/80 border border-emerald-200/80">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-emerald-900 mb-1">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Preventive Action:</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">
                    {risk.preventionTip}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* General Prevention & Screening Awareness Banner */}
        <div className="mt-12 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-teal-900 via-teal-800 to-sky-900 text-white shadow-lg">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-300">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Public Health Action Framework</span>
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold mt-2 text-white">
              The 5 Golden Pillars of Cancer Screening & Prevention
            </h3>
            <p className="mt-2 text-slate-200 text-sm sm:text-base leading-relaxed">
              Screening detects cancer or precancerous tissue before any signs or symptoms appear. Share these life-saving habits with your school, family, and community.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            
            <div className="p-4 rounded-xl bg-teal-800/60 border border-teal-700/60">
              <div className="text-teal-300 font-bold text-xs uppercase mb-1">Pillar 1</div>
              <h4 className="font-bold text-white text-base">Say No to Tobacco</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Avoid all forms of smoking (cigarettes, bidis, vapes) and chewing tobacco. Eliminates the #1 preventable cause of cancer worldwide.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-teal-800/60 border border-teal-700/60">
              <div className="text-teal-300 font-bold text-xs uppercase mb-1">Pillar 2</div>
              <h4 className="font-bold text-white text-base">Vaccines Against Oncogenic Viruses</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Take the HPV vaccine (protects against cervical & throat cancer) and Hepatitis B vaccine (protects against primary liver cancer).
              </p>
            </div>

            <div className="p-4 rounded-xl bg-teal-800/60 border border-teal-700/60">
              <div className="text-teal-300 font-bold text-xs uppercase mb-1">Pillar 3</div>
              <h4 className="font-bold text-white text-base">Active Lifestyle & Plant-Rich Diet</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Maintain a healthy Body Mass Index (BMI). Eat fresh cruciferous vegetables, legumes, fruits, and limit processed meats and alcohol.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-teal-800/60 border border-teal-700/60">
              <div className="text-teal-300 font-bold text-xs uppercase mb-1">Pillar 4</div>
              <h4 className="font-bold text-white text-base">Routine Medical Screenings</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Encourage age-appropriate mammograms, Pap smears / HPV tests, oral cavity exams, and colonoscopies for adult family members.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-teal-800/60 border border-teal-700/60">
              <div className="text-teal-300 font-bold text-xs uppercase mb-1">Pillar 5</div>
              <h4 className="font-bold text-white text-base">UV & Environmental Protection</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Wear sunscreen (SPF 30+), avoid extreme midday sun exposure, and follow workplace protective protocols if handling industrial chemicals.
              </p>
            </div>

            <div className="p-4 rounded-xl bg-teal-800/60 border border-teal-700/60">
              <div className="text-teal-300 font-bold text-xs uppercase mb-1">Pillar 6</div>
              <h4 className="font-bold text-white text-base">Listen to Your Body</h4>
              <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                Never ignore unusual lumps, chronic unexplained coughs, sudden weight loss, or persistent sores. Early consultation saves lives!
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
