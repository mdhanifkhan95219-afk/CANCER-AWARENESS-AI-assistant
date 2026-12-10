/**
 * Section 6: Medical Terms Simplifier
 * Class 12 CBSE Artificial Intelligence Capstone Project (Subject Code: 843)
 *
 * Allows users to enter any oncology/medical term or choose presets to receive:
 * 1. Simple meaning (layperson/student friendly)
 * 2. Scientific explanation (biological mechanism)
 * 3. Short realistic example (how it appears in healthcare)
 *
 * Includes local fast-lookup dictionary and server-side Google Gemini Flash AI simplifier.
 */

import React, { useState } from 'react';
import { PRESET_MEDICAL_TERMS, MedicalTerm } from '../data/cancerData.ts';
import { BookOpen, Search, Sparkles, Loader2, CheckCircle2, ArrowRight, HelpCircle, AlertCircle } from 'lucide-react';

export const TermsSimplifier: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTermData, setActiveTermData] = useState<MedicalTerm>(PRESET_MEDICAL_TERMS[0]);
  const [isLoadingAi, setIsLoadingAi] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Select a preset term
  const handleSelectPreset = (term: MedicalTerm) => {
    setActiveTermData(term);
    setSearchTerm(term.term);
    setErrorMessage(null);
  };

  // Handle Search or AI Simplification
  const handleLookup = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = searchTerm.trim();
    if (!query) return;

    setErrorMessage(null);

    // 1. First check if it matches our curated local glossary
    const localMatch = PRESET_MEDICAL_TERMS.find(
      item => item.term.toLowerCase() === query.toLowerCase()
    );

    if (localMatch) {
      setActiveTermData(localMatch);
      return;
    }

    // 2. If not in curated list, call the server Gemini AI endpoint to simplify
    setIsLoadingAi(true);
    try {
      const res = await fetch('/api/simplify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ term: query }),
      });

      const contentType = res.headers.get('content-type') || '';
      if (res.status === 404 || !contentType.includes('application/json')) {
        setErrorMessage('Live AI lookup requires the Node.js server. Choose any preset term below for instant offline educational definitions.');
        return;
      }

      const data = await res.json();

      if (!res.ok) {
        if (res.status === 429 || data?.isQuotaLimit) {
          setErrorMessage('Free-tier AI limit reached. Please wait a moment before querying another term.');
        } else if (res.status === 503 || data?.isTemporaryUnavailable) {
          setErrorMessage('AI service is experiencing high demand. Please try a preset term or retry shortly.');
        } else {
          setErrorMessage(data?.error || 'Unable to simplify this term right now. Try one of the preset terms.');
        }
        return;
      }

      if (data.result) {
        setActiveTermData({
          term: data.result.term || query,
          category: 'AI Simplified Medical Term',
          simpleMeaning: data.result.simpleMeaning || 'No simple explanation generated.',
          scientificExplanation: data.result.scientificExplanation || 'No scientific explanation generated.',
          example: data.result.example || 'No clinical example available.',
        });
      }
    } catch (err: any) {
      console.warn('Simplifier request issue:', err?.message);
      setErrorMessage('Could not fetch simplification. Try one of the preset terms below.');
    } finally {
      setIsLoadingAi(false);
    }
  };

  return (
    <section id="simplifier" className="py-16 md:py-24 bg-white border-b border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-xs font-bold uppercase tracking-wider">
            <BookOpen className="w-3.5 h-3.5 text-teal-600" />
            <span>Interactive Learning Tool</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Medical Terms Simplifier
          </h2>
          <p className="mt-4 text-base sm:text-lg text-slate-600 leading-relaxed">
            Medical vocabulary can feel intimidating for patients, families, and students. Enter any cancer-related term or choose a preset to get a crystal-clear, 3-part breakdown.
          </p>
        </div>

        {/* Search & Input Form */}
        <div className="mt-8 max-w-2xl">
          <form onSubmit={handleLookup} className="flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Enter any term (e.g. Carcinoma, Staging, Palliative, Biopsy)..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-hidden focus:border-teal-500 focus:ring-2 focus:ring-teal-100 text-sm text-slate-800 placeholder:text-slate-400 bg-slate-50/50"
              />
            </div>
            <button
              type="submit"
              disabled={isLoadingAi || !searchTerm.trim()}
              className="px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              {isLoadingAi ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Simplifying...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Simplify Term</span>
                </>
              )}
            </button>
          </form>

          {/* Preset Term Pills */}
          <div className="mt-4">
            <span className="text-xs font-semibold text-slate-500 block mb-2">
              Popular Presets for Class 12 AI & Biology:
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PRESET_MEDICAL_TERMS.map((item) => (
                <button
                  key={item.term}
                  onClick={() => handleSelectPreset(item)}
                  className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-colors cursor-pointer ${
                    activeTermData.term.toLowerCase() === item.term.toLowerCase()
                      ? 'bg-teal-700 text-white border-teal-700'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                  }`}
                >
                  {item.term}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Error Notice if any */}
        {errorMessage && (
          <div className="mt-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-start gap-3 max-w-3xl">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold">{errorMessage}</p>
              <p className="text-xs text-rose-600 mt-0.5">Tip: Try clicking one of the preset terms above for instant offline definitions.</p>
            </div>
          </div>
        )}

        {/* Simplifier Result Card */}
        <div className="mt-8 max-w-3xl rounded-2xl border border-teal-200 bg-gradient-to-br from-white via-teal-50/20 to-sky-50/30 p-6 sm:p-8 shadow-xs">
          
          <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-teal-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-teal-700">
                {activeTermData.category}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
                {activeTermData.term}
              </h3>
            </div>
            <div className="px-3 py-1 rounded-full bg-teal-100/80 border border-teal-300 text-teal-800 text-xs font-semibold flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-teal-600" />
              <span>Verified Explanation</span>
            </div>
          </div>

          <div className="mt-6 space-y-6">
            
            {/* 1. Simple Meaning */}
            <div className="p-4 rounded-xl bg-white border border-teal-100 shadow-2xs">
              <div className="flex items-center gap-2 text-teal-800 font-bold text-sm mb-1.5">
                <div className="w-6 h-6 rounded-md bg-teal-100 text-teal-700 flex items-center justify-center text-xs font-extrabold">
                  1
                </div>
                <h4>Simple Meaning</h4>
              </div>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed font-medium pl-8">
                {activeTermData.simpleMeaning}
              </p>
            </div>

            {/* 2. Scientific Explanation */}
            <div className="p-4 rounded-xl bg-white border border-teal-100 shadow-2xs">
              <div className="flex items-center gap-2 text-sky-800 font-bold text-sm mb-1.5">
                <div className="w-6 h-6 rounded-md bg-sky-100 text-sky-700 flex items-center justify-center text-xs font-extrabold">
                  2
                </div>
                <h4>Scientific Explanation</h4>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed pl-8">
                {activeTermData.scientificExplanation}
              </p>
            </div>

            {/* 3. Real-World Example */}
            <div className="p-4 rounded-xl bg-amber-50/60 border border-amber-200/60 shadow-2xs">
              <div className="flex items-center gap-2 text-amber-900 font-bold text-sm mb-1.5">
                <div className="w-6 h-6 rounded-md bg-amber-100 text-amber-700 flex items-center justify-center text-xs font-extrabold">
                  3
                </div>
                <h4>Practical Medical Example</h4>
              </div>
              <p className="text-sm text-slate-700 leading-relaxed pl-8 italic">
                "{activeTermData.example}"
              </p>
            </div>

          </div>

          <p className="mt-5 pt-4 border-t border-teal-100 text-[11px] text-slate-500">
            Source &amp; Transparency: Curated presets follow WHO/ICMR/NCI educational references. Custom terms are simplified by Google Gemini (Generative AI) for educational study only.
          </p>

        </div>

      </div>
    </section>
  );
};
