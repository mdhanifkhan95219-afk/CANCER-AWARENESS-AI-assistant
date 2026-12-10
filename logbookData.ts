/**
 * CBSE Class XII Artificial Intelligence Capstone Logbook Data (Subject Code: 843)
 * Structured to match all 12 official CBSE AI Project Logbook sections + Cover, Certificate,
 * Acknowledgement, Project Plan, Team Meeting Minutes, Interviews, Empathy Map, Priority Grid,
 * Data Ethics Table, Testing Feedback Grid, Reflections, and Grading Rubric.
 */

export interface StudentProfile {
  projectTitle: string;
  studentName: string;
  boardRollNo: string;
  schoolName: string;
  schoolLocation: string;
  principalName: string;
  teacherName: string;
  session: string;
  teamMembers: string[];
  liveAppUrl: string;
  videoLink: string;
}

export const DEFAULT_STUDENT_PROFILE: StudentProfile = {
  projectTitle: 'Cancer Awareness AI Assistant (An AI-Based Health Literacy Bot)',
  studentName: 'Your Full Name',
  boardRollNo: '________________',
  schoolName: 'Your School Name',
  schoolLocation: 'City, State',
  principalName: 'Principal Name',
  teacherName: 'AI Subject Teacher Name',
  session: '2025-26',
  teamMembers: [
    'Team Member 1 (Project Leader)',
    'Team Member 2 (Data Expert)',
    'Team Member 3 (Information Researcher)',
    'Team Member 4 (UI/UX Designer)',
    'Team Member 5 (Prototype Builder & Tester)',
  ],
  liveAppUrl: typeof window !== 'undefined' ? window.location.origin : 'https://cancer-awareness-ai-assistant.onrender.com',
  videoLink: 'Add your 3-minute project demonstration video URL here',
};

export const LOGBOOK_PROJECT_PLAN = [
  { phase: 'Preparing for Project', task: 'CBSE Unit 2 & 7 coursework readings & topic selection', planned: 'Week 1', actual: 'Week 1', owner: 'All Team Members' },
  { phase: 'Defining the Problem', task: '5W1H canvas, SDG 3 & 4 mapping & Problem Statement (Sec. 3)', planned: 'Week 2', actual: 'Week 2', owner: 'Project Leader & Researcher' },
  { phase: 'Understanding Users', task: 'Interviews with students/parents & Empathy Map (Sec. 4)', planned: 'Week 3', actual: 'Week 3', owner: 'Information Researcher' },
  { phase: 'Brainstorming & Design', task: '5 AI ideas, 2x2 Priority Grid & User Flow design (Sec. 5–6)', planned: 'Week 4', actual: 'Week 4', owner: 'Designer & Leader' },
  { phase: 'Data & Prototype', task: 'Curate WHO/ICMR/NCI datasets & build Gemini AI Chatbot (Sec. 7–8)', planned: 'Week 5–6', actual: 'Week 5–6', owner: 'Data Expert & Builder' },
  { phase: 'Testing & Refinement', task: 'User testing, Feedback Grid & Concise/In-Depth toggle (Sec. 9)', planned: 'Week 7', actual: 'Week 7', owner: 'Tester & All Members' },
  { phase: 'Logbook & Submission', task: 'Reflections, 3-minute video pitch & final practical file (Sec. 10–12)', planned: 'Week 8', actual: 'Week 8', owner: 'All Team Members' },
];

export const TEAM_MEETING_MINUTES = [
  {
    id: 1,
    title: 'Meeting 1: Problem Selection & Role Assignment',
    purpose: 'Finalize Capstone topic aligned with SDG 3 & SDG 4 and assign team responsibilities.',
    summary: 'Selected Cancer Awareness AI Assistant to counter misinformation; assigned Leader, Data Expert, Researcher, Designer, and Builder/Tester roles.',
  },
  {
    id: 2,
    title: 'Meeting 2: User Interviews & Empathy Mapping',
    purpose: 'Review survey responses from classmates, teachers, and parents.',
    summary: 'Identified confusion around medical terms (biopsy, metastasis) and demand for simple non-diagnostic explanations.',
  },
  {
    id: 3,
    title: 'Meeting 3: Secondary Data Verification (WHO, ICMR, NCI)',
    purpose: 'Ensure all cancer facts, myths, and prevention tips are accurate, unbiased, and privacy-safe.',
    summary: 'Verified 5 major cancer types, 6 myth-vs-fact cards, and 10 medical glossary terms; confirmed zero personal user data collection.',
  },
  {
    id: 4,
    title: 'Meeting 4: Prototype Build & Medical Safety Guardrails',
    purpose: 'Integrate Google Gemini Flash via secure server-side API (Unit 7 Activity 6).',
    summary: 'Implemented backend proxy (/api/chat, /api/simplify), strict refusal of clinical diagnosis/prescriptions, and HTTP 429 quota alerts.',
  },
  {
    id: 5,
    title: 'Meeting 5: User Testing & Final Refinement',
    purpose: 'Evaluate user feedback and finalize logbook & presentation.',
    summary: 'Added Concise vs. In-Depth response toggle and Guided Health Bot topics based on user testing observations.',
  },
];

export const USER_INTERVIEWS = [
  {
    q: 'What challenge do you face when reading about cancer online?',
    a: 'Medical terms like malignant, carcinoma, and metastasis are too complex, and social media forwards create panic or spread myths.',
  },
  {
    q: 'What type of information would help students and families most?',
    a: 'Simple explanations of early warning signs, preventable lifestyle risk factors, myths vs. facts, and clear meaning of clinical words.',
  },
  {
    q: 'How would you prefer an AI health awareness bot to explain topics?',
    a: 'Give quick bullet points for fast reading, plus an option to read an in-depth scientific explanation when studying.',
  },
  {
    q: 'What safety boundary do you expect from an educational AI bot?',
    a: 'It should never claim to diagnose someone or suggest medicines, and should clearly remind users to visit a qualified doctor.',
  },
];

export const AI_BRAINSTORM_IDEAS = [
  { id: 'AI Idea #1', title: 'Google Gemini Flash Chatbot (React + Express)', note: 'High user value & high ease — chosen solution with server-side API security & dynamic Q&A.' },
  { id: 'AI Idea #2', title: 'Rule-Based Landbot Flow', note: 'Easy to build, but limited to fixed scripts and cannot simplify arbitrary medical terms.' },
  { id: 'AI Idea #3', title: 'Voiceflow Voice Assistant', note: 'Useful for audio accessibility, but harder to scan tables and biological comparisons.' },
  { id: 'AI Idea #4', title: 'Custom Python/NLTK Decision Tree', note: 'Harder to maintain broad medical literacy explanations cleanly in a browser.' },
  { id: 'AI Idea #5', title: 'Static Medical PDF Handbook', note: 'Low interactivity; users still struggle with unfamiliar oncology jargon.' },
];

export const DATA_SOURCES_TABLE = [
  {
    tier: 'Have (Primary Core)',
    source: 'World Health Organization (WHO) Cancer Fact Sheets',
    owner: 'WHO (Public Health Agency)',
    permission: 'Yes (Public Educational Reference)',
    ethics: 'Verified, unbiased, globally peer-reviewed',
  },
  {
    tier: 'Want / Need',
    source: 'ICMR - National Cancer Registry Programme (India)',
    owner: 'ICMR / Govt. of India',
    permission: 'Yes (Open Public Health Data)',
    ethics: 'Representative of Indian population; zero PII',
  },
  {
    tier: 'Nice to Have',
    source: 'National Cancer Institute (NCI) Dictionary & Guides',
    owner: 'NIH / NCI',
    permission: 'Yes (Public Domain Education)',
    ethics: 'Accurate, recent, age-appropriate explanations',
  },
];

export const LOGBOOK_RUBRIC = [
  { step: 'Problem Definition', criteria3: 'Local/community gap explained in detail with research (WHO stats, SDG 3 & 4).' },
  { step: 'The Users', criteria3: 'Complete interviews, observations, Empathy Map & refined problem statement.' },
  { step: 'Brainstorming', criteria3: 'Creative & critical comparison of 5 AI ideas via 2x2 Priority Grid.' },
  { step: 'Design', criteria3: 'Clear 7-section user flow showing improved health literacy experience.' },
  { step: 'Data', criteria3: 'Verified secondary datasets (WHO, ICMR, NCI) with privacy & bias checks.' },
  { step: 'Prototype', criteria3: 'Working full-stack Gemini AI bot & Medical Terms Simplifier with safety guardrails.' },
  { step: 'Testing', criteria3: 'Tested with peers/teachers/parents; refined with Concise vs. In-Depth toggle.' },
  { step: 'Team & Individual Reflection', criteria3: 'Clear collaboration records, individual takeaways & ethical AI APA citations.' },
];
