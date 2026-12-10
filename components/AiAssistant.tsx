/**
 * Section 7: Gemini AI Knowledge Assistant
 * Class 12 CBSE Artificial Intelligence Capstone Project (Subject Code: 843)
 * Follows Unit 7 Activity 6 (Customized Chatbot with Gemini API):
 * - Multi-turn conversational history via secure backend /api/chat endpoint
 * - Free-tier eligible Google Gemini Flash integration
 * - Medical safety and LLM limitation / transparency warnings
 * - Clear error & free-tier quota (HTTP 429) handling
 */

import React, { useState, useRef, useEffect } from 'react';
import { Bot, Send, User, Trash2, AlertCircle, Sparkles, Loader2, ShieldAlert, Info } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}

export const AiAssistant: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-1',
      sender: 'assistant',
      text: `Hello! I am your **Cancer Awareness AI Assistant**, developed as a Class 12 CBSE Artificial Intelligence project.

I am here to help you learn about cancer biology, prevention, terminology, and common myths using verified scientific knowledge.

⚠️ **Important Medical Safety Reminder:**
I am an educational knowledge assistant, **not a doctor or diagnostic tool**. I cannot evaluate personal symptoms, predict disease, or prescribe medications. For any personal health questions, always consult a qualified doctor or oncologist.

What cancer awareness or biology topic would you like to explore today?`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputMessage, setInputMessage] = useState('');
  const [responseMode, setResponseMode] = useState<'concise' | 'detailed'>('detailed');
  const [isLoading, setIsLoading] = useState(false);
  const [quotaError, setQuotaError] = useState<string | null>(null);
  const [lastFailedMessage, setLastFailedMessage] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom of chat
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  // Guided Health Bot topics (matching CBSE Design & Testing conversational flow)
  const suggestedPrompts = [
    'Explain what cancer is and how normal cells differ from cancer cells',
    'Overview of 5 major cancer types and warning signs',
    'Cancer risk factors, precautions & prevention steps',
    'What is the difference between benign and malignant tumors?',
    'Debunk common cancer myths vs scientific facts',
    'What does metastasis mean and why is early detection vital?',
  ];

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() || isLoading) return;

    setQuotaError(null);

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setLastFailedMessage(textToSend.trim());

    // Update state with user message and reset input
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    if (!customText) setInputMessage('');
    setIsLoading(true);

    try {
      // Build history for the server (map sender to 'user' | 'model')
      const historyPayload = updatedMessages
        .filter((m) => m.id !== 'welcome-1')
        .map((m) => ({
          role: m.sender === 'user' ? 'user' : 'model',
          text: m.text,
        }));

      // Call our secure server-side Express API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend.trim(),
          history: historyPayload,
          responseMode,
        }),
      });

      const contentType = response.headers.get('content-type') || '';
      if (response.status === 404 || !contentType.includes('application/json')) {
        setQuotaError(
          'Live Gemini AI requires running the Node.js server (server.ts) with GEMINI_API_KEY. Static hosts like GitHub Pages cannot run backend AI routes—deploy on Render (free) to enable live AI.'
        );
        return;
      }

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429 || data?.isQuotaLimit) {
          setQuotaError('Free-tier API limit reached. Please wait a minute before sending another question.');
        } else if (response.status === 503 || data?.isTemporaryUnavailable) {
          setQuotaError('The Gemini AI server is experiencing brief high demand. Please click Retry in a moment.');
        } else {
          setQuotaError(data?.error || 'Could not reach the Gemini AI assistant. Please try again.');
        }
        return;
      }

      // Success, clear last failed message
      setLastFailedMessage(null);

      const assistantMsg: ChatMessage = {
        id: `assistant-${Date.now()}`,
        sender: 'assistant',
        text: data.reply || 'I could not generate an answer right now. Please try again.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err: any) {
      console.warn('Chat request issue:', err?.message);
      setQuotaError('Network connection issue. Please check your internet or retry your question.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: `welcome-${Date.now()}`,
        sender: 'assistant',
        text: 'Chat history cleared. Feel free to ask any cancer biology or awareness question!',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
    setQuotaError(null);
  };

  // Simple Markdown-style formatter (handles **bold**, bullet points, and newlines)
  const renderFormattedText = (rawText: string) => {
    const lines = rawText.split('\n');
    return lines.map((line, lineIdx) => {
      // Format bold text
      const parts = line.split(/(\*\*.*?\*\*)/g);
      const formattedLine = parts.map((part, partIdx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={partIdx} className="font-bold text-slate-900">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return part;
      });

      // Format bullet lines
      if (line.trim().startsWith('* ') || line.trim().startsWith('- ')) {
        return (
          <div key={lineIdx} className="flex items-start gap-2 my-1 pl-2">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-600 mt-2 shrink-0" />
            <span className="text-slate-800">{formattedLine}</span>
          </div>
        );
      }

      // Empty lines
      if (!line.trim()) {
        return <div key={lineIdx} className="h-2" />;
      }

      return (
        <p key={lineIdx} className="my-1 leading-relaxed text-slate-800">
          {formattedLine}
        </p>
      );
    });
  };

  return (
    <section id="ai-assistant" className="py-16 md:py-24 bg-gradient-to-b from-slate-50 to-teal-50/30 border-b border-slate-200/80">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-100/80 border border-teal-300 text-teal-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-teal-600" />
            <span>Google Gemini Flash • CBSE Unit 7 Chatbot</span>
          </div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Gemini AI Knowledge Assistant
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600 leading-relaxed">
            Have a question about cancer cell biology, prevention, or medical terms? Ask our AI assistant below. Answers are grounded in simple, accessible English.
          </p>
        </div>

        {/* Chat Container Card */}
        <div className="mt-10 bg-white rounded-3xl border border-teal-200/90 shadow-lg overflow-hidden flex flex-col h-[650px]">
          
          {/* Chat Window Top Bar */}
          <div className="px-6 py-4 bg-gradient-to-r from-teal-700 to-sky-700 text-white flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xs flex items-center justify-center text-white">
                <Bot className="w-6 h-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-base leading-tight">Cancer Awareness AI</h3>
                  <span className="flex items-center gap-1 text-[11px] font-semibold bg-teal-500/40 text-teal-100 px-2 py-0.5 rounded-full border border-teal-400/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-300 animate-pulse" />
                    Online
                  </span>
                </div>
                <p className="text-xs text-teal-100">
                  Class 12 CBSE AI Capstone (Code 843) • Educational Chatbot
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {/* Concise vs. In-Depth Explanation Toggle (Section 9.4 Testing Refinement) */}
              <div className="hidden sm:flex items-center bg-white/15 rounded-lg p-0.5 text-[11px] font-bold">
                <button
                  type="button"
                  onClick={() => setResponseMode('concise')}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    responseMode === 'concise' ? 'bg-white text-teal-800 shadow-2xs' : 'text-teal-100 hover:text-white'
                  }`}
                >
                  Concise
                </button>
                <button
                  type="button"
                  onClick={() => setResponseMode('detailed')}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    responseMode === 'detailed' ? 'bg-white text-teal-800 shadow-2xs' : 'text-teal-100 hover:text-white'
                  }`}
                >
                  In-Depth
                </button>
              </div>
              <button
                onClick={handleClearChat}
                className="p-2 rounded-lg text-teal-100 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title="Clear chat conversation"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mobile Concise vs. In-Depth Toggle + Medical Safety Disclaimer Strip */}
          <div className="px-4 py-2 bg-amber-50 border-b border-amber-200/80 text-amber-900 text-xs flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4 text-amber-600 shrink-0" />
              <span>
                <strong>Educational safety note:</strong> Not for medical diagnosis or drug prescriptions. Consult a doctor for personal symptoms.
              </span>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex sm:hidden items-center bg-amber-200/60 rounded-md p-0.5 text-[10px] font-bold">
                <button
                  type="button"
                  onClick={() => setResponseMode('concise')}
                  className={`px-2 py-0.5 rounded-sm cursor-pointer ${
                    responseMode === 'concise' ? 'bg-amber-900 text-white' : 'text-amber-900'
                  }`}
                >
                  Concise
                </button>
                <button
                  type="button"
                  onClick={() => setResponseMode('detailed')}
                  className={`px-2 py-0.5 rounded-sm cursor-pointer ${
                    responseMode === 'detailed' ? 'bg-amber-900 text-white' : 'text-amber-900'
                  }`}
                >
                  In-Depth
                </button>
              </div>
              <span className="text-[10px] font-bold uppercase text-amber-800 bg-amber-200/70 px-1.5 py-0.5 rounded-sm shrink-0">
                CBSE AI 843
              </span>
            </div>
          </div>

          {/* Chat Message Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 bg-slate-50/50">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${
                  msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    msg.sender === 'user'
                      ? 'bg-slate-800 text-white'
                      : 'bg-teal-600 text-white shadow-xs'
                  }`}
                >
                  {msg.sender === 'user' ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble */}
                <div
                  className={`max-w-[85%] sm:max-w-[75%] rounded-2xl px-4 py-3 text-sm shadow-2xs ${
                    msg.sender === 'user'
                      ? 'bg-teal-600 text-white rounded-tr-xs'
                      : 'bg-white border border-slate-200/90 text-slate-800 rounded-tl-xs'
                  }`}
                >
                  {msg.sender === 'user' ? (
                    <p className="whitespace-pre-wrap leading-relaxed">{msg.text}</p>
                  ) : (
                    <div className="text-slate-800 space-y-1">{renderFormattedText(msg.text)}</div>
                  )}

                  <span
                    className={`block text-[10px] mt-1.5 text-right font-medium ${
                      msg.sender === 'user' ? 'text-teal-200' : 'text-slate-400'
                    }`}
                  >
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {/* Loading Indicator */}
            {isLoading && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs px-4 py-3 shadow-2xs flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-teal-600 animate-spin" />
                  <span className="text-xs text-slate-500 font-medium">
                    Consulting Gemini AI educational knowledge base...
                  </span>
                </div>
              </div>
            )}

            {/* Quota or Temporary High Demand Notice */}
            {quotaError && (
              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start justify-between gap-2.5">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-semibold">{quotaError}</p>
                    <p className="mt-0.5 text-amber-800">
                      You can retry or choose one of the quick questions below.
                    </p>
                  </div>
                </div>
                {lastFailedMessage && (
                  <button
                    onClick={() => handleSendMessage(lastFailedMessage)}
                    disabled={isLoading}
                    className="shrink-0 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs cursor-pointer shadow-2xs transition-colors"
                  >
                    Retry
                  </button>
                )}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Suggested Quick Prompts */}
          <div className="px-4 py-2.5 bg-slate-100/70 border-t border-slate-200 overflow-x-auto">
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="text-[11px] font-bold text-slate-500 uppercase flex items-center gap-1 shrink-0">
                <Sparkles className="w-3 h-3 text-teal-600" />
                Quick Questions:
              </span>
              {suggestedPrompts.map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(prompt)}
                  disabled={isLoading}
                  className="text-xs px-2.5 py-1 rounded-full bg-white border border-slate-300 text-slate-700 hover:border-teal-400 hover:text-teal-700 transition-colors disabled:opacity-50 shrink-0 cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Input Field */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="p-4 bg-white border-t border-slate-200 flex items-center gap-2"
          >
            <input
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              placeholder="Type your cancer-related question (e.g. How does radiation therapy work?)..."
              disabled={isLoading}
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-hidden focus:border-teal-500 focus:ring-2 focus:ring-teal-100 text-sm text-slate-800 placeholder:text-slate-400 bg-slate-50/50"
            />
            <button
              type="submit"
              disabled={isLoading || !inputMessage.trim()}
              className="px-5 py-3 rounded-xl bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white font-bold text-sm shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>

        </div>

        {/* Unit 7 Generative AI Transparency & Citation Disclosure */}
        <div className="mt-4 px-4 py-3 rounded-xl bg-white border border-slate-200 text-xs text-slate-600 flex items-start gap-2.5 shadow-2xs">
          <Info className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong className="text-slate-800">AI Transparency &amp; Limitation Notice (CBSE AI Unit 7):</strong> Responses are generated by <em>Google Gemini (Generative AI / Weak AI)</em> for classroom and public health literacy. Because Large Language Models prioritize fluent language and can occasionally produce inaccuracies, always verify medical facts with qualified healthcare professionals or primary authorities (WHO, ICMR, NCI).
          </p>
        </div>

      </div>
    </section>
  );
};
