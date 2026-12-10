/**
 * Cancer Awareness AI Assistant - Server
 * Class 12 CBSE Artificial Intelligence Capstone Project (Subject Code: 843)
 *
 * Implements CBSE AI Student Handbook Unit 7 (Activity 6: Gemini API Chatbot):
 * 1. Secure server-side Gemini API integration (API key stays protected in process.env).
 * 2. Fast live Gemini responses via gemini-3.5-flash-lite (ThinkingLevel.MINIMAL) + backup.
 * 3. Multi-turn educational chat endpoint (/api/chat) with Concise / In-Depth support.
 * 4. Medical terms simplifier endpoint (/api/simplify) with structured JSON output.
 * 5. Clear HTTP error reporting (429 quota limit, 503 busy, 403/500 missing key).
 */

import express, { type Request, type Response } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

// Load environment variables from .env if present
dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

// Initialize Google GenAI client securely on server side
const apiKey = process.env.GEMINI_API_KEY || '';

const ai = new GoogleGenAI({
  apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    },
  },
});

// System instruction enforcing medical safety and Class 12 educational clarity
const MEDICAL_SAFETY_SYSTEM_INSTRUCTION = `
You are the Cancer Awareness AI Assistant, built as a Class 12 CBSE Artificial Intelligence school project (Subject Code: 843).
Your mission is to spread reliable, accurate, and easily understandable cancer awareness and biology education.

STRICT MEDICAL SAFETY & ETHICS RULES:
1. You are strictly an EDUCATIONAL tool, NEVER a diagnostic medical system.
2. NEVER diagnose cancer or tell a user whether they have or might have cancer.
3. NEVER prescribe, recommend, or adjust medications, dosages, or personal medical treatments.
4. If a user asks about personal symptoms, lumps, pain, or health worries:
   - Emphasize clearly that only a qualified doctor or oncologist can evaluate symptoms.
   - Advise them politely to consult a healthcare professional without causing panic.
5. Do NOT ask for or store personal private medical records.
6. Use simple, clear English that high-school students, teachers, and families can easily understand.
7. Explain complex concepts using clear everyday analogies.
8. If you are uncertain about something or scientific evidence is incomplete, explicitly state that scientific consensus is incomplete rather than guessing.
9. Never invent or hallucinate medical facts. Align all facts with WHO, ICMR, and NCI standards.
10. Keep answers well-structured with clear bullet points and bold highlights for readability.
`.trim();

/**
 * Calls free-tier eligible Gemini models in order of lowest latency and highest availability.
 * Primary: gemini-3.5-flash-lite (ThinkingLevel.MINIMAL -> sub-second response)
 * Backup:  gemini-4-hydrogen (ThinkingLevel.LOW)
 */
async function generateFastGeminiResponse(params: {
  contents: any;
  systemInstruction?: string;
  responseMimeType?: string;
  responseSchema?: any;
}) {
  const candidates: Array<{ model: string; thinkingLevel: ThinkingLevel }> = [
    { model: 'gemini-3.5-flash-lite', thinkingLevel: ThinkingLevel.MINIMAL },
    { model: 'gemini-4-hydrogen', thinkingLevel: ThinkingLevel.LOW },
  ];

  let lastError: any = null;

  for (const candidate of candidates) {
    try {
      const config: any = {
        thinkingConfig: { thinkingLevel: candidate.thinkingLevel },
      };
      if (params.systemInstruction) config.systemInstruction = params.systemInstruction;
      if (params.responseMimeType) config.responseMimeType = params.responseMimeType;
      if (params.responseSchema) config.responseSchema = params.responseSchema;

      const response = await ai.models.generateContent({
        model: candidate.model,
        contents: params.contents,
        config,
      });

      if (response && response.text) {
        return { text: response.text, modelUsed: candidate.model };
      }
    } catch (err: any) {
      lastError = err;
      const msg = String(err?.message || '');
      // Stop immediately if API key is invalid or quota is exceeded
      if (
        err?.status === 400 ||
        err?.status === 403 ||
        err?.status === 429 ||
        msg.includes('API_KEY_INVALID') ||
        msg.includes('RESOURCE_EXHAUSTED')
      ) {
        throw err;
      }
      // On temporary 503 overload, try the next candidate model immediately
    }
  }

  throw lastError || new Error('Gemini service did not return a response.');
}

/**
 * Maps Gemini API errors cleanly to clear HTTP status codes & user-friendly JSON messages.
 */
function handleGeminiError(res: Response, err: any) {
  const status = err?.status;
  const msg = String(err?.message || '');

  if (status === 429 || msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED') || msg.toLowerCase().includes('quota')) {
    return res.status(429).json({
      error: 'Free-tier Gemini API limit reached. Please wait a minute before sending another request.',
      isQuotaLimit: true,
    });
  }

  if (status === 403 || msg.includes('API_KEY_INVALID') || msg.includes('PERMISSION_DENIED')) {
    return res.status(403).json({
      error: 'Invalid or unauthorized GEMINI_API_KEY. Please verify your API key in Settings > Secrets or Render Environment Variables.',
    });
  }

  if (status === 503 || msg.includes('503') || msg.includes('UNAVAILABLE')) {
    return res.status(503).json({
      error: 'Gemini AI servers are experiencing brief high demand. Please click Retry in a moment.',
      isTemporaryUnavailable: true,
    });
  }

  return res.status(502).json({
    error: 'Could not reach the Gemini AI service right now. Please try again in a moment.',
  });
}

/**
 * Endpoint: POST /api/chat
 * Live multi-turn educational chat powered by Gemini AI.
 */
app.post('/api/chat', async (req: Request, res: Response) => {
  try {
    const { message, history, responseMode } = req.body;
    const mode: 'concise' | 'detailed' = responseMode === 'concise' ? 'concise' : 'detailed';

    if (!message || typeof message !== 'string' || !message.trim()) {
      return res.status(400).json({ error: 'Please enter a valid question.' });
    }

    if (!apiKey) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not configured on the server. Add it in Settings > Secrets or your hosting Environment Variables.',
      });
    }

    // Format recent conversation history for multi-turn context
    const contents: Array<{ role: string; parts: Array<{ text: string }> }> = [];

    if (Array.isArray(history)) {
      const recentHistory = history.slice(-6);
      for (const item of recentHistory) {
        if (item && item.text && (item.role === 'user' || item.role === 'model')) {
          contents.push({
            role: item.role,
            parts: [{ text: String(item.text) }],
          });
        }
      }
    }

    contents.push({
      role: 'user',
      parts: [{ text: message.trim() }],
    });

    const depthRule =
      mode === 'concise'
        ? '\n\nRESPONSE DEPTH MODE: Give a CONCISE summary (3–5 short bullet points, maximum 110 words) for quick reading.'
        : '\n\nRESPONSE DEPTH MODE: Give a clear, structured IN-DEPTH explanation with biological mechanism, prevention context, and a simple analogy.';

    const result = await generateFastGeminiResponse({
      contents,
      systemInstruction: MEDICAL_SAFETY_SYSTEM_INSTRUCTION + depthRule,
    });

    return res.json({ reply: result.text, modelUsed: result.modelUsed });
  } catch (err: any) {
    return handleGeminiError(res, err);
  }
});

/**
 * Endpoint: POST /api/simplify
 * Live Gemini medical term simplifier returning structured 3-part JSON.
 */
app.post('/api/simplify', async (req: Request, res: Response) => {
  try {
    const { term } = req.body;

    if (!term || typeof term !== 'string' || !term.trim()) {
      return res.status(400).json({ error: 'Please enter a medical term to simplify.' });
    }

    if (!apiKey) {
      return res.status(500).json({
        error: 'GEMINI_API_KEY is not configured on the server. Add it in Settings > Secrets or your hosting Environment Variables.',
      });
    }

    const cleanTerm = term.trim();
    const prompt = `Explain the cancer/medical term "${cleanTerm}" in simple, Class 12 student-friendly language.
Provide:
1. term: the canonical term name
2. simpleMeaning: 1-2 sentence plain English definition that a student or layperson immediately understands.
3. scientificExplanation: 2-3 sentences explaining the underlying biology or clinical process.
4. example: A concrete, realistic educational example demonstrating how doctors or patients encounter this term.`;

    const result = await generateFastGeminiResponse({
      contents: prompt,
      systemInstruction: 'You are an educational biology and oncology tutor. Return only valid JSON according to the schema.',
      responseMimeType: 'application/json',
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          term: { type: Type.STRING },
          simpleMeaning: { type: Type.STRING },
          scientificExplanation: { type: Type.STRING },
          example: { type: Type.STRING },
        },
        required: ['term', 'simpleMeaning', 'scientificExplanation', 'example'],
      },
    });

    const parsed = JSON.parse(result.text || '{}');
    return res.json({ result: parsed, modelUsed: result.modelUsed });
  } catch (err: any) {
    return handleGeminiError(res, err);
  }
});

/**
 * Health check endpoint
 */
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'healthy',
    project: 'Cancer Awareness AI Assistant',
    curriculum: 'CBSE Class 12 Artificial Intelligence (Subject Code: 843)',
    sdgAlignment: ['SDG 3: Good Health and Well-being', 'SDG 4: Quality Education'],
    primaryModel: 'gemini-3.5-flash-lite',
    geminiConfigured: Boolean(apiKey),
  });
});

/**
 * Start Express with Vite dev middleware in development or static dist/ in production.
 */
async function startServer() {
  const isProduction =
    process.env.NODE_ENV === 'production' ||
    process.env.npm_lifecycle_event === 'start';

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[Cancer Awareness AI Assistant] Server running at http://localhost:${PORT}`);
  });
}

startServer();
