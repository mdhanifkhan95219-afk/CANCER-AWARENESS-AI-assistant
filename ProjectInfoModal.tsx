/**
 * Project Info & Printable CBSE Logbook Modal Component
 * Class 12 CBSE Artificial Intelligence Capstone Project (Subject Code: 843)
 *
 * Mirrors the teacher-approved Class XII Capstone Project Report structure:
 * - Cover Page, Certificate, Acknowledgement & AI Project Logbook Header
 * - All 12 CBSE Logbook Sections (Introduction through Video/Live Link & Appendix Rubric)
 * - Customizable Student / School / Teacher / Team Details (saved locally in browser)
 * - One-click Print / Save as PDF support for practical submission
 */

import React, { useState, useEffect } from 'react';
import {
  X,
  Award,
  Printer,
  FileText,
  Edit3,
  Layers,
  ShieldCheck,
  RotateCcw,
} from 'lucide-react';
import {
  DEFAULT_STUDENT_PROFILE,
  LOGBOOK_PROJECT_PLAN,
  TEAM_MEETING_MINUTES,
  USER_INTERVIEWS,
  AI_BRAINSTORM_IDEAS,
  DATA_SOURCES_TABLE,
  LOGBOOK_RUBRIC,
  type StudentProfile,
} from '../data/logbookData.ts';

interface ProjectInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ModalTab = 'report' | 'customize' | 'methodology' | 'viva';

const STORAGE_KEY = 'cbse_843_cancer_logbook_profile_v1';

export const ProjectInfoModal: React.FC<ProjectInfoModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<ModalTab>('report');
  const [profile, setProfile] = useState<StudentProfile>(DEFAULT_STUDENT_PROFILE);

  // Load saved student/school customization from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setProfile({ ...DEFAULT_STUDENT_PROFILE, ...JSON.parse(saved) });
      }
    } catch {
      // Ignore storage read errors in restricted browsers
    }
  }, []);

  const updateProfile = (patch: Partial<StudentProfile>) => {
    const updated = { ...profile, ...patch };
    setProfile(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage write errors
    }
  };

  const resetProfile = () => {
    setProfile(DEFAULT_STUDENT_PROFILE);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handlePrintPdf = () => {
    setActiveTab('report');
    setTimeout(() => {
      window.print();
    }, 100);
  };

  if (!isOpen) return null;

  const tabs: { id: ModalTab; label: string; icon: React.ElementType }[] = [
    { id: 'report', label: 'Full Logbook Report (Sec 1–12)', icon: FileText },
    { id: 'customize', label: 'Edit My School & Team Details', icon: Edit3 },
    { id: 'methodology', label: 'Unit 2 & 7 Technical Notes', icon: ShieldCheck },
    { id: 'viva', label: 'Viva Q&A', icon: Layers },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/70 backdrop-blur-xs overflow-y-auto print-report-wrapper">
      <div className="relative w-full max-w-4xl my-4 sm:my-6 bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh] print-report-wrapper">
        
        {/* Header (hidden during print) */}
        <div className="px-6 py-4 bg-gradient-to-r from-teal-700 via-teal-800 to-sky-800 text-white flex items-center justify-between gap-3 no-print">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
              <Award className="w-6 h-6 text-teal-300" />
            </div>
            <div>
              <h3 className="font-extrabold text-base sm:text-xl text-white">
                CBSE Class XII AI Capstone Report &amp; Logbook
              </h3>
              <p className="text-xs text-teal-200">
                Subject Code: 843 • Teacher-Ready 12-Section Practical File
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrintPdf}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white text-teal-800 hover:bg-teal-50 font-bold text-xs shadow-xs cursor-pointer transition-colors"
              title="Print or Save Complete Project Report as PDF"
            >
              <Printer className="w-4 h-4" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
            <button
              onClick={onClose}
              aria-label="Close documentation"
              className="p-2 rounded-xl text-teal-100 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs (hidden during print) */}
        <div className="px-4 sm:px-6 py-2.5 bg-slate-100 border-b border-slate-200 flex gap-2 overflow-x-auto no-print">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-teal-700 text-white shadow-2xs'
                    : 'bg-white text-slate-600 hover:text-teal-700 border border-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-6 text-sm text-slate-800 print-report-scroll">

          {/* TAB 1: COMPLETE 12-SECTION PRINTABLE LOGBOOK REPORT */}
          {activeTab === 'report' && (
            <div className="space-y-8">
              
              {/* Cover Page Block */}
              <section className="p-6 sm:p-8 rounded-2xl border-2 border-slate-300 bg-white text-center space-y-4 print-avoid-break">
                <p className="text-xs font-bold uppercase tracking-widest text-teal-700">
                  Central Board of Secondary Education (Subject Code: 843)
                </p>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  A Capstone Project on {profile.projectTitle}
                </h1>
                <p className="text-base font-bold text-slate-700">Class XII — Artificial Intelligence</p>

                <div className="pt-4 space-y-1 text-sm text-slate-700">
                  <p className="font-semibold">Project Report Submitted by:</p>
                  <p className="text-lg font-extrabold text-teal-800 underline">{profile.studentName}</p>
                  <p>Board Roll No.: <span className="font-mono font-semibold">{profile.boardRollNo}</span></p>
                </div>

                <div className="pt-4 border-t border-slate-200 text-sm text-slate-700 space-y-1">
                  <p className="font-extrabold text-slate-900 text-base">{profile.schoolName}</p>
                  <p className="text-xs text-slate-500">{profile.schoolLocation}</p>
                  <p className="pt-2 font-semibold text-xs">
                    All India Senior Secondary Certificate Examination • Session {profile.session}
                  </p>
                </div>
              </section>

              {/* Certificate & Acknowledgement */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 print-page-break">
                <section className="p-6 rounded-2xl border border-slate-200 bg-slate-50/40 space-y-4 print-avoid-break">
                  <h2 className="text-lg font-extrabold text-center text-slate-900 underline">CERTIFICATE</h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                    This is to certify that <strong>{profile.studentName}</strong> of Class XII, student of{' '}
                    <strong>{profile.schoolName}</strong>, has successfully completed their Artificial Intelligence Capstone
                    Project file on the topic <strong>{profile.projectTitle}</strong> under the guidance of{' '}
                    <strong>{profile.teacherName}</strong> during the academic session {profile.session} as prescribed by
                    the CBSE Class XII Examination (Subject Code: 843).
                  </p>
                  <div className="pt-8 grid grid-cols-2 gap-4 text-xs text-slate-600">
                    <div className="border-t border-slate-400 pt-1">Signature of Teacher</div>
                    <div className="border-t border-slate-400 pt-1">Signature of Principal</div>
                    <div className="border-t border-slate-400 pt-1 col-span-2 w-1/2 mt-4">Signature of Examiner</div>
                  </div>
                </section>

                <section className="p-6 rounded-2xl border border-slate-200 bg-slate-50/40 space-y-4 print-avoid-break">
                  <h2 className="text-lg font-extrabold text-center text-slate-900 underline">ACKNOWLEDGEMENT</h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                    I extend my sincere gratitude to my Principal <strong>{profile.principalName}</strong> and my
                    Artificial Intelligence teacher <strong>{profile.teacherName}</strong> for their continuous encouragement,
                    guidance, and support throughout this Capstone project. I also thank my parents and teammates for their
                    valuable feedback during research and user testing.
                  </p>
                  <p className="pt-6 text-xs text-slate-600">Date: ______________</p>
                </section>
              </div>

              {/* AI Project Logbook Header */}
              <section className="p-5 rounded-2xl border border-teal-200 bg-teal-50/40 space-y-2 text-xs sm:text-sm print-avoid-break">
                <h2 className="text-base font-extrabold text-teal-900">AI PROJECT LOGBOOK OVERVIEW</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <p><strong>Project Name:</strong> {profile.projectTitle}</p>
                  <p><strong>School Name:</strong> {profile.schoolName}</p>
                  <p><strong>Year / Class:</strong> {profile.session} • Class XII (Subject Code: 843)</p>
                  <p><strong>Teacher Name:</strong> {profile.teacherName}</p>
                </div>
                <div className="pt-2">
                  <strong>Team Members:</strong>{' '}
                  {profile.teamMembers.filter(Boolean).join(', ')}
                </div>
              </section>

              {/* Section 1: Introduction */}
              <section className="space-y-2 print-avoid-break">
                <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-200 pb-1">
                  1. INTRODUCTION
                </h2>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-700">
                  The <strong>Cancer Awareness AI Assistant</strong> is an educational web application and AI-powered health literacy bot aligned with <strong>SDG 3 (Good Health and Well-being)</strong> and <strong>SDG 4 (Quality Education)</strong>. According to the World Health Organization (WHO), between 30% and 50% of cancer deaths are preventable through lifestyle changes and early detection. This application simplifies cellular biology, major cancer types, risk factors, myths vs. facts, and complex oncology terminology into plain student-friendly English, powered by a medically guarded Gemini AI chatbot.
                </p>
              </section>

              {/* Section 2: Team Roles, Project Plan, Communications & Minutes */}
              <section className="space-y-4 print-page-break">
                <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-200 pb-1">
                  2. TEAM ROLES, PROJECT PLAN &amp; MEETING MINUTES
                </h2>

                <div>
                  <h3 className="text-xs font-bold uppercase text-slate-600 mb-2">2.1 Team Roles &amp; Responsibilities</h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-100 text-slate-800">
                        <tr>
                          <th className="p-2.5">Role</th>
                          <th className="p-2.5">Role Description</th>
                          <th className="p-2.5">Assigned Member</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        <tr><td className="p-2.5 font-semibold">Project Leader</td><td className="p-2.5">Schedules tasks, tracks CBSE logbook milestones, coordinates team communication.</td><td className="p-2.5">{profile.teamMembers[0] || 'Leader'}</td></tr>
                        <tr><td className="p-2.5 font-semibold">Data Expert</td><td className="p-2.5">Selects &amp; verifies WHO, ICMR-NCDIR, and NCI educational facts and bias checks.</td><td className="p-2.5">{profile.teamMembers[1] || 'Data Expert'}</td></tr>
                        <tr><td className="p-2.5 font-semibold">Information Researcher</td><td className="p-2.5">Collects user questions, conducts interviews, and compiles myth-vs-fact explanations.</td><td className="p-2.5">{profile.teamMembers[2] || 'Researcher'}</td></tr>
                        <tr><td className="p-2.5 font-semibold">Designer</td><td className="p-2.5">Creates clean healthcare UI, comparison tables, and mobile-friendly visual layout.</td><td className="p-2.5">{profile.teamMembers[3] || 'Designer'}</td></tr>
                        <tr><td className="p-2.5 font-semibold">Prototype Builder &amp; Tester</td><td className="p-2.5">Integrates Gemini AI API securely on backend, tests safety guardrails &amp; gathers feedback.</td><td className="p-2.5">{profile.teamMembers[4] || profile.studentName}</td></tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase text-slate-600 mb-2">2.2 Project Plan &amp; 2.3 Communications Plan (Twice-weekly meetings via class &amp; online docs)</h3>
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead className="bg-slate-100 text-slate-800">
                        <tr>
                          <th className="p-2">Phase</th>
                          <th className="p-2">Task</th>
                          <th className="p-2">Planned</th>
                          <th className="p-2">Actual</th>
                          <th className="p-2">Responsible</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-200">
                        {LOGBOOK_PROJECT_PLAN.map((row, i) => (
                          <tr key={i}>
                            <td className="p-2 font-semibold">{row.phase}</td>
                            <td className="p-2">{row.task}</td>
                            <td className="p-2">{row.planned}</td>
                            <td className="p-2">{row.actual}</td>
                            <td className="p-2">{row.owner}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase text-slate-600 mb-2">2.4 Team Meeting Minutes Summary</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {TEAM_MEETING_MINUTES.map((m) => (
                      <div key={m.id} className="p-3 rounded-xl border border-slate-200 bg-slate-50/60 print-avoid-break">
                        <p className="font-bold text-slate-900">{m.title}</p>
                        <p className="text-slate-600 mt-0.5"><strong>Purpose:</strong> {m.purpose}</p>
                        <p className="text-slate-700 mt-0.5"><strong>Outcome:</strong> {m.summary}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Section 3: Problem Definition */}
              <section className="space-y-2 print-avoid-break">
                <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-200 pb-1">
                  3. PROBLEM DEFINITION
                </h2>
                <ul className="list-disc pl-5 text-xs sm:text-sm space-y-1 text-slate-700">
                  <li><strong>3.1 Community Issues:</strong> Misinformation about diseases on social media, complex clinical language, fear of screening, and limited accessible health literacy.</li>
                  <li><strong>3.2 Focus Issue:</strong> Improving public and student cancer awareness, prevention habits, and terminology clarity without triggering panic.</li>
                  <li><strong>3.4 Team Problem Statement:</strong> &ldquo;How can we help students, families, and everyday citizens overcome medical jargon and cancer myths so that they adopt preventive habits and early screening awareness?&rdquo;</li>
                </ul>
              </section>

              {/* Section 4: The Users & Empathy Map */}
              <section className="space-y-3 print-page-break">
                <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-200 pb-1">
                  4. THE USERS (INTERVIEWS &amp; EMPATHY MAP)
                </h2>
                <p className="text-xs sm:text-sm text-slate-700">
                  <strong>4.1–4.2 Target Users &amp; Observations:</strong> High-school students, parents, teachers, and everyday families who search online for health facts but struggle with technical terms and unverified rumors.
                </p>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase text-slate-600">4.3 User Interview Questions &amp; Responses</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                    {USER_INTERVIEWS.map((item, idx) => (
                      <div key={idx} className="p-3 rounded-xl border border-slate-200 bg-white">
                        <p className="font-bold text-slate-900">Q{idx + 1}: {item.q}</p>
                        <p className="text-slate-600 mt-1"><strong>Ans:</strong> {item.a}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase text-slate-600 mb-2">4.4 Empathy Map</h3>
                  <div className="grid grid-cols-2 gap-2.5 text-xs">
                    <div className="p-3 rounded-xl border border-slate-200 bg-slate-50"><strong>SAYS:</strong> &ldquo;Words like biopsy and metastasis confuse us—give simple meanings.&rdquo;</div>
                    <div className="p-3 rounded-xl border border-slate-200 bg-slate-50"><strong>THINKS:</strong> &ldquo;Is cancer always fatal or inherited? Can lifestyle prevent it?&rdquo;</div>
                    <div className="p-3 rounded-xl border border-slate-200 bg-slate-50"><strong>DOES:</strong> Reads unverified forwarded messages without checking WHO/ICMR facts.</div>
                    <div className="p-3 rounded-xl border border-slate-200 bg-slate-50"><strong>FEELS:</strong> Overwhelmed by fear and medical terms; wants calm, reliable guidance.</div>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700">
                  <strong>4.6 Refined Problem Statement:</strong> &ldquo;Students and families are experiencing confusion and delayed awareness about cancer today because medical terminology is complex and unverified myths spread quickly online.&rdquo;
                </p>
              </section>

              {/* Section 5 & 6: Brainstorming & Design */}
              <section className="space-y-3 print-avoid-break">
                <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-200 pb-1">
                  5. BRAINSTORMING &amp; 6. DESIGN
                </h2>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-100"><tr><th className="p-2">Idea</th><th className="p-2">Tool / Concept</th><th className="p-2">Priority Grid Assessment</th></tr></thead>
                    <tbody className="divide-y divide-slate-200">
                      {AI_BRAINSTORM_IDEAS.map((idea) => (
                        <tr key={idea.id}>
                          <td className="p-2 font-bold">{idea.id}</td>
                          <td className="p-2 font-semibold">{idea.title}</td>
                          <td className="p-2">{idea.note}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs sm:text-sm text-slate-700">
                  <strong>5.3 Selected Solution &amp; 6.1 User Journey:</strong> Selected a <strong>Google Gemini Flash Web Chatbot + Educational Portal</strong> (High Value, High Ease). Users browse Home &rarr; Understanding Cancer &rarr; 5 Cancer Types &rarr; Risk Factors &amp; Prevention &rarr; Myths vs. Facts &rarr; Medical Terms Simplifier &rarr; Interactive AI Assistant (24/7 accessible, with Concise/In-Depth toggle).
                </p>
              </section>

              {/* Section 7 & 8: Data & Prototype */}
              <section className="space-y-3 print-page-break">
                <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-200 pb-1">
                  7. DATA &amp; 8. PROTOTYPE
                </h2>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-100"><tr><th className="p-2">Category</th><th className="p-2">Source</th><th className="p-2">Owner</th><th className="p-2">Permission</th><th className="p-2">Ethical Check</th></tr></thead>
                    <tbody className="divide-y divide-slate-200">
                      {DATA_SOURCES_TABLE.map((row, idx) => (
                        <tr key={idx}>
                          <td className="p-2 font-bold">{row.tier}</td>
                          <td className="p-2">{row.source}</td>
                          <td className="p-2">{row.owner}</td>
                          <td className="p-2">{row.permission}</td>
                          <td className="p-2">{row.ethics}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-xs sm:text-sm text-slate-700">
                  <strong>8.1–8.3 Prototype Tools &amp; Safety Outputs:</strong> Built with React, TypeScript, Express.js, and <code>@google/genai</code> (Gemini Flash free-tier). Server-side API integration hides keys securely. The bot outputs educational biology explanations, warns when scientific consensus is incomplete, refuses personal diagnosis or drug prescriptions, and advises users to consult qualified healthcare professionals.
                </p>
              </section>

              {/* Section 9: Testing & Feedback Grid */}
              <section className="space-y-3 print-avoid-break">
                <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-200 pb-1">
                  9. TESTING &amp; USER FEEDBACK GRID
                </h2>
                <p className="text-xs sm:text-sm text-slate-700">
                  <strong>9.1–9.2 Test Users &amp; Observations:</strong> Tested by team members, parents, and teachers. Users appreciated myth-busting and clear tables, noted an AI bot cannot replace a doctor, and requested both brief summaries and detailed explanations.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="p-3 rounded-xl border border-emerald-200 bg-emerald-50/50">
                    <strong className="text-emerald-900 block mb-1">WHAT WORKS:</strong>
                    Verified WHO/ICMR facts, clean healthcare layout, 3-part medical term simplifier, and instant safety disclaimers.
                  </div>
                  <div className="p-3 rounded-xl border border-amber-200 bg-amber-50/50">
                    <strong className="text-amber-900 block mb-1">WHAT NEEDS TO CHANGE:</strong>
                    Add response length personalization for quick reading vs. deeper biology study, plus guided quick-topic buttons.
                  </div>
                  <div className="p-3 rounded-xl border border-sky-200 bg-sky-50/50">
                    <strong className="text-sky-900 block mb-1">QUESTIONS ASKED:</strong>
                    (1) Were oncology concepts easier to understand? (2) Were safety limits clear? (3) Did it work smoothly on mobile?
                  </div>
                  <div className="p-3 rounded-xl border border-teal-200 bg-teal-50/50">
                    <strong className="text-teal-900 block mb-1">IDEAS IMPLEMENTED (9.4):</strong>
                    Added the <strong>Concise / In-Depth toggle</strong> and <strong>Guided Health Bot topics</strong> directly in the chat header!
                  </div>
                </div>
              </section>

              {/* Section 10, 11 & 12: Collaboration, Reflections & Links */}
              <section className="space-y-3 print-avoid-break">
                <h2 className="text-base font-extrabold text-slate-900 border-b border-slate-200 pb-1">
                  10. TEAM COLLABORATION, 11. REFLECTIONS &amp; 12. PROJECT LINKS
                </h2>
                <p className="text-xs sm:text-sm text-slate-700">
                  <strong>10. Team Collaboration &amp; 11. Learning Reflection:</strong> Each member contributed across research, UI design, server-side Gemini integration, and safety testing. Key learnings include prompt engineering for hallucination control, securing API keys on the backend, and ethical healthcare AI limits.
                </p>
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs space-y-1.5">
                  <p><strong>12.1 Working Web App &amp; AI Health Bot Link:</strong> <span className="font-mono text-teal-800 break-all">{profile.liveAppUrl}</span></p>
                  <p><strong>12.2 Team Video Pitch Link:</strong> <span className="text-slate-700">{profile.videoLink}</span></p>
                  <p><strong>12.3 APA Citation (Unit 7):</strong> Google. (2025). <em>Gemini Flash</em> [Large language model]. https://ai.google.dev/ (Cross-verified with WHO, ICMR-NCDIR, and NCI).</p>
                </div>
              </section>

              {/* Appendix Grading Rubric */}
              <section className="space-y-2 print-avoid-break">
                <h2 className="text-sm font-extrabold text-slate-900">APPENDIX: CBSE LOGBOOK ASSESSMENT CHECKLIST</h2>
                <div className="overflow-x-auto rounded-xl border border-slate-200">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead className="bg-slate-100"><tr><th className="p-2">Logbook Step</th><th className="p-2">3-Point Excellence Benchmark Covered</th></tr></thead>
                    <tbody className="divide-y divide-slate-200">
                      {LOGBOOK_RUBRIC.map((r, i) => (
                        <tr key={i}><td className="p-2 font-semibold">{r.step}</td><td className="p-2">{r.criteria3}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

            </div>
          )}

          {/* TAB 2: CUSTOMIZE STUDENT & SCHOOL DETAILS */}
          {activeTab === 'customize' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h4 className="font-bold text-slate-900 text-base">Customize Your School &amp; Team Details</h4>
                  <p className="text-xs text-slate-500">
                    Your edits immediately update the Cover Page, Certificate, Acknowledgement &amp; Logbook Report for printing.
                  </p>
                </div>
                <button
                  onClick={resetProfile}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Defaults</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Student Name</label>
                  <input
                    type="text"
                    value={profile.studentName}
                    onChange={(e) => updateProfile({ studentName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">CBSE Board Roll No.</label>
                  <input
                    type="text"
                    value={profile.boardRollNo}
                    onChange={(e) => updateProfile({ boardRollNo: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">School Name</label>
                  <input
                    type="text"
                    value={profile.schoolName}
                    onChange={(e) => updateProfile({ schoolName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">School City / State</label>
                  <input
                    type="text"
                    value={profile.schoolLocation}
                    onChange={(e) => updateProfile({ schoolLocation: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">AI Teacher Name</label>
                  <input
                    type="text"
                    value={profile.teacherName}
                    onChange={(e) => updateProfile({ teacherName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Principal Name</label>
                  <input
                    type="text"
                    value={profile.principalName}
                    onChange={(e) => updateProfile({ principalName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Academic Session</label>
                  <input
                    type="text"
                    value={profile.session}
                    onChange={(e) => updateProfile({ session: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-teal-500"
                  />
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Live Project URL</label>
                  <input
                    type="text"
                    value={profile.liveAppUrl}
                    onChange={(e) => updateProfile({ liveAppUrl: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-teal-500"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="font-bold text-slate-700 block mb-1">Team Members (comma-separated)</label>
                  <input
                    type="text"
                    value={profile.teamMembers.join(', ')}
                    onChange={(e) =>
                      updateProfile({
                        teamMembers: e.target.value.split(',').map((s) => s.trim()),
                      })
                    }
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 focus:outline-hidden focus:border-teal-500"
                  />
                </div>
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  onClick={() => setActiveTab('report')}
                  className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs cursor-pointer"
                >
                  Preview Updated Report
                </button>
                <button
                  onClick={handlePrintPdf}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs cursor-pointer flex items-center gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Print / Save as PDF</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 3: UNIT 2 & 7 TECHNICAL NOTES */}
          {activeTab === 'methodology' && (
            <div className="space-y-4 text-xs sm:text-sm">
              <h4 className="font-bold text-slate-900 text-base">
                CBSE Student Handbook Alignment (Unit 2 &amp; Unit 7 — Code 843)
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div className="p-4 rounded-xl bg-teal-50 border border-teal-200">
                  <strong className="text-teal-900 block mb-1">Unit 2: Capstone 5W1H &amp; IBM 10 Steps</strong>
                  Business Understanding (5W1H), Analytic Approach (Generative AI/NLP), Secondary Data Collection (WHO/ICMR/NCI), Cleaning &amp; Structuring, AI Modelling, Safety Evaluation, Deployment, and Testing Feedback.
                </div>
                <div className="p-4 rounded-xl bg-sky-50 border border-sky-200">
                  <strong className="text-sky-900 block mb-1">Unit 7 Activity 6: Gemini API Chatbot</strong>
                  Uses <code>@google/genai</code> securely on Express (<code>/api/chat</code> &amp; <code>/api/simplify</code>), preserves conversation history, handles LLM hallucination limits, and separates Concise vs. In-Depth answers.
                </div>
              </div>
              <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
                <strong>Ethical &amp; Medical Safety Guardrails:</strong> Zero PII/login collected, explicit non-diagnostic refusal prompts, visible AI transparency banner, and explicit HTTP 429 free-tier quota notice.
              </div>
            </div>
          )}

          {/* TAB 4: VIVA Q&A */}
          {activeTab === 'viva' && (
            <div className="space-y-4">
              <div className="p-5 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-2.5 text-xs sm:text-sm text-teal-950">
                <h4 className="font-bold text-teal-900 text-base flex items-center gap-1.5">
                  <Layers className="w-4 h-4 text-teal-700" />
                  <span>Key CBSE Viva / Examiner Questions (Subject Code 843)</span>
                </h4>
                <p>• <strong>Q: Which CBSE Class 12 units does this project cover?</strong> — Unit 2 (Capstone Design Thinking &amp; IBM 10-step Methodology) and Unit 7 Activity 6 (Customized Chatbot with Gemini API), aligned to SDG 3 &amp; SDG 4.</p>
                <p>• <strong>Q: Why use a backend Express server instead of calling Gemini directly in React?</strong> — Per Unit 7 security guidelines, keeping the API key in server environment variables prevents anyone from stealing it via browser inspection.</p>
                <p>• <strong>Q: How did user testing improve your chatbot?</strong> — As documented in Logbook Section 9, users requested quick summaries alongside deep explanations, so we added the Concise / In-Depth toggle and guided topic buttons.</p>
                <p>• <strong>Q: How do you handle LLM hallucinations in healthcare?</strong> — Strict system instructions forbid diagnosis or drug prescriptions, enforce an uncertainty statement, and remind users to consult qualified doctors.</p>
                <p>• <strong>Q: What is the biological difference between benign and malignant tumors?</strong> — Benign tumors stay localized inside a capsule and do not spread; malignant tumors invade surrounding tissue and can metastasize via blood or lymph vessels.</p>
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer (hidden during print) */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4 no-print">
          <span className="text-[11px] text-slate-500 hidden sm:inline">
            CBSE Artificial Intelligence • Class XII • Subject Code 843
          </span>
          <button
            onClick={onClose}
            className="ml-auto px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs sm:text-sm cursor-pointer shadow-xs transition-colors"
          >
            Close Logbook
          </button>
        </div>

      </div>
    </div>
  );
};
