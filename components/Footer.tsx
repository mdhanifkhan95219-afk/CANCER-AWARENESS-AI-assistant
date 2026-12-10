/**
 * Footer Component
 * Class 12 CBSE Artificial Intelligence School Project
 * 
 * Includes:
 * 1. Project details & CBSE AI Curriculum reference
 * 2. Strict Medical Disclaimer
 * 3. Official evidence-based reference links (WHO, ICMR, NCI)
 */

import React from 'react';
import { Activity, ShieldAlert, ExternalLink, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-14 pb-10 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand & Project Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-sky-500 flex items-center justify-center text-white font-bold">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <span className="font-extrabold text-lg text-white tracking-tight">
                  CANCER AWARENESS
                </span>
                <span className="block text-xs font-semibold text-teal-400">
                  AI ASSISTANT
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed">
              An educational Capstone initiative developed for the <strong className="text-slate-200">Class 12 CBSE Artificial Intelligence Project (Subject Code: 843)</strong>, aligned with SDG 3 (Good Health) and SDG 4 (Quality Education).
            </p>

            <div className="text-[11px] text-slate-400 font-medium">
              CBSE AI Subject Code 843 • Class XII Capstone Presentation
            </div>
          </div>

          {/* Evidence-Based Resource Links */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">
              Official Health Authorities
            </h4>
            <p className="text-xs text-slate-400">
              Information on this website is referenced from verified international and national health registries:
            </p>
            <ul className="space-y-2 text-xs">
              <li>
                <a
                  href="https://www.who.int/news-room/fact-sheets/detail/cancer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-teal-400 hover:text-teal-300 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>World Health Organization (WHO) — Cancer Fact Sheet</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.ncdirindia.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-teal-400 hover:text-teal-300 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>ICMR - National Cancer Registry Programme (India)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.cancer.gov"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 text-teal-400 hover:text-teal-300 transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>National Cancer Institute (NCI, USA)</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Medical Safety & Ethics Disclaimer */}
          <div className="space-y-3 p-5 rounded-2xl bg-slate-800/80 border border-slate-700">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4" />
              <span>Medical Safety & Ethics Disclaimer</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              This application is strictly for <strong className="text-white">educational and academic awareness purposes</strong>. It does not provide medical diagnoses, treatment planning, or clinical advice.
            </p>
            <p className="text-xs text-slate-400 leading-relaxed">
              If you or someone you know exhibits persistent concerning symptoms or has health questions, please schedule an appointment with a qualified oncologist or healthcare provider immediately.
            </p>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Cancer Awareness AI Assistant • Class 12 CBSE AI Capstone (Subject Code 843)</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Built with ethical AI transparency for public health education</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 inline fill-rose-500" />
          </div>
        </div>

      </div>
    </footer>
  );
};
