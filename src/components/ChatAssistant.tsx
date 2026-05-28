import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles, User, HelpCircle, Loader2 } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

interface ChatAssistantProps {
  lang: "English" | "Khmer";
  userProfile?: any;
}

export default function ChatAssistant({ lang, userProfile }: ChatAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: lang === "Khmer" 
        ? "សួស្តី! ខ្ញុំជាជំនួយការអាជីព AI ផ្ទាល់ខ្លួនរបស់អ្នក។ ខ្ញុំអាចជួយដោះស្រាយបញ្ហា CV, សម្ភាសន៍ការងារ ឬរៀបទម្រង់គណនី LinkedIn បាន។ តើអ្នកចង់ឱ្យខ្ញុំជួយអ្វីខ្លះនៅថ្ងៃនេះ?"
        : "Hello and welcome! I am your CV Match AI Career Advisor. I can help rewrite your CV objective, suggest salary guidelines, explain the STAR interview formula, or audit your LinkedIn strategy. What shall we optimize first today?"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const isKhmer = lang === "Khmer";

  const suggestedQuestions = isKhmer 
    ? [
        { label: "តើអ្វីទៅជាវិធីសាស្ត្រ STAR?", query: "តើអ្វីទៅជា STAR interview technique ហើយប្រើប្រាស់វាយ៉ាងដូចម្តេច?" },
        { label: "គន្លឹះដំឡើងពិន្ទុ ATS", query: "តើមានវិធីសាស្ត្រអ្វីខ្លះដើម្បីបង្កើនពិន្ទុ ATS លើ CV របស់ខ្ញុំ?" },
        { label: "រៀបចំ LinkedIn ឱ្យទាក់ទាញ", query: "តើត្រូវរៀបចំ Headline និង About Section លើ LinkedIn ឱ្យទាក់ទាញភ្នាក់ងារជ្រើសរើសបុគ្គលិកដោយរបៀបណា?" }
      ]
    : [
        { label: "Explain STAR Technique", query: "Explain the STAR technique for answering interview questions with clear examples." },
        { label: "How to beat ATS systems?", query: "How do ATS algorithms screen resumes and how can I optimize my CV to score higher than 90%?" },
        { label: "Customize my LinkedIn bio", query: "Give me 3 outstanding templates for LinkedIn headlines and professional bios for a tech developer." }
      ];

  // Auto-scroll to the bottom of the chat list
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim() || loading) return;
    
    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [...messages, userMsg],
          userProfile,
          language: lang
        })
      });

      if (!response.ok) throw new Error("Connection failed");
      const data = await response.json();
      
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.reply || "I am processing your query, feel free to elaborate." }
      ]);
    } catch (_) {
      // Offline fallback simulations if needed
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: isKhmer 
            ? "សូមអភ័យទោស! ខ្ញុំកំពុងជួបបញ្ហាភ្ជាប់បណ្តាញជាបណ្តោះអាសន្ន។ ប៉ុន្តែកុំបារម្ភ គន្លឹះចម្បងក្នុងការបង្កើនពិន្ទុ ATS គឺ៖ ១. ប្រើប្រាស់ពាក្យគន្លឹះ (Keywords) ពីការពិពណ៌នាការងារ។ ២. ចៀសវាងការដាក់រូបភាព ឬក្រាហ្វិកច្រើនជ្រុលនៅក្នុងតំបន់អត្ថបទ។ ៣. ប្រើប្រាស់ពុម្ពអក្សរស្តង់ដារ (Standard Fonts) ដូចជា Inter ឬ Arial។"
            : "I appreciate your patience. While my server-side core re-establishes synchronization, here is a quick tip: Always use active verbs like 'Spearheaded', 'Optimized', and 'Engineered' rather than passive ones like 'Responsible for' to trigger positive recruiter ratings, and list numeric metrics to show quantitative impact!"
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded Dialog Box */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 25, scale: 0.93 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="mb-4 flex h-[500px] w-80 sm:w-96 flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-950/95 shadow-2x shadow-blue-500/10 backdrop-blur-xl"
            id="chat-assistant-container"
          >
            {/* Header Block */}
            <div className="flex items-center justify-between bg-gradient-to-r from-slate-900 to-slate-950 p-4 border-b border-slate-800">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white shadow-md">
                  <Sparkles className="h-4.5 w-4.5 text-blue-100" />
                  <span className="absolute -bottom-0.5 -right-0.5 flex h-2 w-2 rounded-full bg-emerald-400 border border-slate-900" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white leading-tight">
                    CV Match Advisor
                  </h3>
                  <p className="text-[10px] text-emerald-400 font-mono leading-none">
                    ONLINE &bull; {isKhmer ? "ភ្នាក់ងារទំនើប" : "AI AGENT"}
                  </p>
                </div>
              </div>
              <button
                id="close-chat-advisor"
                onClick={() => setIsOpen(false)}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white transition"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* Chat Messages Scrolling Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-slate-800">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex items-start gap-2 max-w-[85%] ${
                    msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                  }`}
                >
                  <div
                    className={`flex h-6.5 w-6.5 shrink-0 select-none items-center justify-center rounded-md font-mono text-[10px] ${
                      msg.role === "user"
                        ? "bg-slate-800 text-slate-200"
                        : "bg-blue-600/20 text-blue-400"
                    }`}
                  >
                    {msg.role === "user" ? <User className="h-3.5 w-3.5" /> : "AI"}
                  </div>
                  <div
                    className={`rounded-lg p-3 text-xs leading-relaxed ${
                      msg.role === "user"
                        ? "bg-blue-600 text-white shadow-md shadow-blue-600/10"
                        : "bg-slate-900 text-slate-200 border border-slate-800/60"
                    }`}
                    style={{ whiteSpace: "pre-line" }}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2 max-w-[80%] mr-auto">
                  <div className="flex h-6.5 w-6.5 select-none items-center justify-center rounded-md bg-blue-600/10 text-blue-400 text-[10px] font-mono">
                    AI
                  </div>
                  <div className="rounded-lg bg-slate-900 border border-slate-800/80 p-3 text-slate-300 text-xs flex items-center gap-2">
                    <Loader2 className="h-3.5 w-3.5 animate-spin text-blue-400" />
                    <span>Analyzing constraints...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Suggested Prompts Grid */}
            <div className="p-3 bg-slate-950 border-t border-slate-900">
              <span className="text-[10px] font-mono text-slate-500 block mb-2 uppercase tracking-wider flex items-center gap-1">
                <HelpCircle className="h-3 w-3" />
                {isKhmer ? "សំណួរគំរូ" : "Suggested Actions"}
              </span>
              <div className="flex flex-wrap gap-1.5">
                {suggestedQuestions.map((sq, i) => (
                  <button
                    key={i}
                    id={`suggested-q-${i}`}
                    onClick={() => handleSendMessage(sq.query)}
                    className="text-[10px] text-left text-slate-300 hover:text-white bg-slate-900 border border-slate-800/80 rounded-md px-2 py-1 hover:border-slate-700 transition"
                  >
                    {sq.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Input Form Box */}
            <form
              id="chatbot-msg-form"
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="flex items-center gap-2 border-t border-slate-900 bg-slate-900/40 p-3"
            >
              <input
                id="chatbot-msg-input"
                type="text"
                placeholder={isKhmer ? "សរសេរសំណួររបស់អ្នកនៅទីនេះ..." : "Ask your career question..."}
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-blue-600 focus:outline-none"
              />
              <button
                id="chatbot-msg-submit"
                type="submit"
                disabled={loading || !inputText.trim()}
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-40 transition cursor-pointer shrink-0"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Button Circle */}
      <motion.button
        id="trigger-floating-advisor"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-tr from-blue-600 to-indigo-600 shadow-xl shadow-blue-600/30 text-white transition cursor-pointer"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <X className="h-6 w-6" key="close-icon" />
          ) : (
            <div className="relative flex items-center justify-center" key="msg-icon">
              <MessageSquare className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
            </div>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
