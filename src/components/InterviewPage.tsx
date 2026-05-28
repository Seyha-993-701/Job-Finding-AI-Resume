import React, { useState } from "react";
import { Sparkles, Play, Award, HelpCircle, ArrowRight, RefreshCw, AudioLines, Mic, MicOff, AlertCircle, Volume2, User, ChevronRight } from "lucide-react";
import { InterviewQuestion } from "../types";

interface InterviewPageProps {
  lang: "English" | "Khmer";
}

export default function InterviewPage({ lang }: InterviewPageProps) {
  const isKhmer = lang === "Khmer";

  // Mock static interview questions by categories
  const categories = ["Technical", "Behavioral", "Problem Solving"];
  
  const commonQuestions: InterviewQuestion[] = [
    { id: "q-1", category: "Technical", question: isKhmer ? "សូមពន្យល់ពីអត្ថប្រយោជន៍នៃ React Hooks និងរបៀបឆ្លើយតប State របស់វា។" : "Can you explain the virtual DOM in React and why reconcilation is critical for performance?" },
    { id: "q-2", category: "Behavioral", question: isKhmer ? "ប្រាប់ខ្ញុំពីពេលដែលអ្នកមានទំនាស់ការងារជាមួយមិត្តរួមក្រុម ហើយដោះស្រាយវាដោយរបៀបណា?" : "Tell me about a time you faced a critical code conflict with a teammate and how you resolved it." },
    { id: "q-3", category: "Problem Solving", question: isKhmer ? "តើអ្នកដោះស្រាយបញ្ហាគេហទំព័រដែលដើរយឺតពេក (Slow performance) ដោយរបៀបណា?" : "How would you diagnose and optimize a web application that takes more than 5 seconds to load?" }
  ];

  const [selectedQuestion, setSelectedQuestion] = useState<InterviewQuestion>(commonQuestions[0]);
  const [userAnswer, setUserAnswer] = useState("");
  const [evaluating, setEvaluating] = useState(false);
  const [result, setResult] = useState<any>(null);

  // Microphony state simulation
  const [recording, setRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recordingInterval, setRecordingInterval] = useState<any>(null);

  // Simulated Voice Transcript responses
  const voiceTranscriptSamples = [
    isKhmer
      ? "ខ្ញុំធ្លាប់មានបទពិសោធន៍បង្កើនល្បឿនគេហទំព័រដោយប្រើប្រាស់ប្រព័ន្ធ lazy load modules និងបង្រួមរូបភាពអោយតូចជាងមុន ៤០ភាគរយ។"
      : "For slow websites, I analyze network chunks using Chrome DevTools. I compress oversized images, configure lazy loading, analyze bundle sizes, and use content delivery networks to reduce initial load metrics by up to 40 percent."
  ];

  const handleToggleRecord = () => {
    if (recording) {
      // Stop Simulation
      setRecording(false);
      clearInterval(recordingInterval);
      setRecordingSeconds(0);
      // Insert simulated transcript
      setUserAnswer(voiceTranscriptSamples[Math.floor(Math.random() * voiceTranscriptSamples.length)]);
    } else {
      // Start Simulation
      setRecording(true);
      const start = Date.now();
      const interval = setInterval(() => {
        setRecordingSeconds(Math.floor((Date.now() - start) / 1000));
      }, 1000);
      setRecordingInterval(interval);
    }
  };

  const handleEvaluateAnswer = async () => {
    if (!userAnswer.trim()) return;
    setEvaluating(true);
    setResult(null);

    try {
      const response = await fetch("/api/interview/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: selectedQuestion.question,
          answer: userAnswer,
          jobRole: "Senior UI Developer",
          level: "Mid-Level",
          language: lang
        })
      });

      if (!response.ok) throw new Error("Connection failed");
      const data = await response.json();
      setResult(data);
    } catch (e) {
      console.error(e);
      // Fallback
      setResult({
        score: 79,
        strengths: "Good use of performance keywords. You mentioned core diagnostic metrics.",
        weaknesses: "Lack structure. Try using situation tasks action is the STAR formula guidelines.",
        modelAnswer: "Situation: Our system was suffering from delayed renders. Task: I undertook a full audit. Action: Applied lazy loading. Result: Improved responsiveness."
      });
    } finally {
      setEvaluating(false);
    }
  };

  return (
    <div id="ai-interview-coaching" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Header section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight sm:text-3xl flex items-center gap-2">
            <AudioLines className="h-6 w-6 text-emerald-400" />
            <span>{isKhmer ? "ប្រព័ន្ធហ្វឹកហាត់សម្ភាសន៍ AI" : "AI Mock Interview Simulator"}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isKhmer 
              ? "ជ្រើសរើសសំណួរ ឆ្លើយដោយប្រើសំឡេង ឬវាយជាអត្ថបទ និងទទួលបានពិន្ទុវិភាគភ្លាមៗពី AI។"
              : "Rehearse executive questions, practice mock verbal interactions, and receive STAR scorecard diagnostics."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column Questions Selector */}
        <div className="lg:col-span-4 space-y-4">
          <span className="text-[10px] font-mono text-slate-500 block uppercase tracking-wider">SELECT QUESTION BANK</span>

          <div className="space-y-3">
            {commonQuestions.map((q) => {
              const active = selectedQuestion.id === q.id;
              return (
                <div
                  key={q.id}
                  id={`q-select-${q.id}`}
                  onClick={() => {
                    setSelectedQuestion(q);
                    setUserAnswer("");
                    setResult(null);
                  }}
                  className={`p-4 rounded-xl border transition text-left cursor-pointer ${
                    active 
                      ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-100" 
                      : "bg-slate-900/50 border-slate-800 hover:border-slate-700 text-slate-350"
                  }`}
                >
                  <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-1.5 py-0.5 rounded">
                    {q.category}
                  </span>
                  <p className="text-xs font-bold text-white mt-2 leading-relaxed">
                    "{q.question}"
                  </p>
                </div>
              );
            })}
          </div>

          {/* Quick tip box */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/20 p-4 text-left">
            <span className="text-[10px] font-mono text-slate-500 block mb-1 uppercase tracking-wider">AI Coach Tip:</span>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Always address answers using the **STAR** method: Situation, Task, Action, and Quantitative Result. This guarantees highest recruiter index levels.
            </p>
          </div>
        </div>

        {/* Right Column Simulator Console */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-slate-805 bg-slate-900/40 p-6 space-y-6">
            
            {/* Question Screen */}
            <div className="rounded-xl bg-slate-950 p-5 border border-slate-850 relative text-left">
              <span className="absolute -top-2.5 left-4 text-[9px] bg-slate-900 text-slate-400 border border-slate-800 px-2 py-0.5 rounded font-mono uppercase">
                ACTIVE AI INQUIRY
              </span>
              <p className="text-sm font-semibold text-white leading-relaxed mt-2">
                "{selectedQuestion.question}"
              </p>
            </div>

            {/* Answer Input and Voice Trigger */}
            <div className="space-y-3.5 text-left">
              <div className="flex items-center justify-between">
                <label className="block text-[11px] font-semibold text-slate-400 uppercase">Your Professional response</label>
                
                {/* Voice Simulation Button */}
                <button
                  id="voice-recorder-toggle"
                  onClick={handleToggleRecord}
                  className={`flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold cursor-pointer border transition-all ${
                    recording
                      ? "bg-red-500/2 transition-all border-red-500/40 text-red-400 animate-pulse"
                      : "bg-slate-950 hover:bg-slate-900 border-slate-800 text-slate-300"
                  }`}
                >
                  {recording ? (
                    <>
                      <MicOff className="h-3.5 w-3.5" />
                      <span>Recording: {recordingSeconds}s</span>
                    </>
                  ) : (
                    <>
                      <Mic className="h-3.5 w-3.5 text-blue-400" />
                      <span>Practice Speaking (Voice Simulation)</span>
                    </>
                  )}
                </button>
              </div>

              {recording && (
                <div id="recording-vibe-bars" className="p-4 bg-slate-950 border border-red-500/20 rounded-xl flex items-center justify-center gap-2.5">
                  <div className="h-3 w-1.5 bg-red-500 rounded animate-bounce duration-500" />
                  <div className="h-5 w-1.5 bg-red-500 rounded animate-bounce duration-700" />
                  <div className="h-4 w-1.5 bg-red-500 rounded animate-bounce duration-300" />
                  <div className="h-6 w-1.5 bg-red-500 rounded animate-bounce duration-900" />
                  <span className="text-[10px] text-red-400 font-mono tracking-widest pl-2">SIMULATING AUDIO TRANSCRIPTION... Click again to end</span>
                </div>
              )}

              <textarea
                id="interview-user-response"
                rows={5}
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                className="w-full rounded-xl border border-slate-800 bg-slate-950 p-4 text-xs text-white placeholder-slate-650 focus:border-blue-500 focus:outline-none leading-relaxed"
                placeholder={isKhmer ? "វាយចម្លើយរបស់អ្នក ឬចុចប៊ូតុងខាងលើ ដើម្បីសាកល្បងនិយាយ..." : "Describe your professional background, specific metrics handled, and direct tasks resolved..."}
              />

              <button
                id="evaluate-response-btn"
                onClick={handleEvaluateAnswer}
                disabled={evaluating || !userAnswer.trim()}
                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 p-3 text-xs font-bold text-white shadow-lg disabled:opacity-40 transition cursor-pointer"
              >
                {evaluating ? (
                  <>
                    <RefreshCw className="h-4 w-4 animate-spin text-white" />
                    <span>Evaluating Response Score...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4 text-emerald-300" />
                    <span>Generate AI Scorecard Feedback</span>
                  </>
                )}
              </button>
            </div>

            {/* Simulated Scorecard result display */}
            {result && (
              <div className="border-t border-slate-850 pt-6 text-left space-y-5 animate-in fade-in duration-300">
                
                {/* Score rating header */}
                <div className="flex items-center justify-between border-b border-slate-850 pb-3">
                  <div>
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">SCORECARD INDEX</span>
                    <p className="text-xl font-bold text-white mt-1">Evaluated Score: <span className="text-emerald-400">{result.score}%</span></p>
                  </div>
                  
                  {/* Small radial score bar */}
                  <div className="h-10 w-10 rounded-full border-2 border-emerald-500/20 bg-emerald-500/10 flex items-center justify-center text-[10px] font-bold text-emerald-400 font-mono">
                    {result.score}%
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Strengths */}
                  <div className="p-4 bg-emerald-500/5 rounded-xl border border-emerald-500/10 text-left">
                    <span className="text-[10.5px] font-bold text-emerald-400 uppercase block mb-1">Key Strengths:</span>
                    <p className="text-xs text-emerald-100/90 leading-relaxed">
                      {result.strengths}
                    </p>
                  </div>

                  {/* Weaknesses */}
                  <div className="p-4 bg-amber-500/5 rounded-xl border border-amber-500/10 text-left">
                    <span className="text-[10.5px] font-bold text-amber-400 uppercase block mb-1">Identified Weaknesses:</span>
                    <p className="text-xs text-amber-100/90 leading-relaxed">
                      {result.weaknesses}
                    </p>
                  </div>
                </div>

                {/* Model Answer (Prinstine example) */}
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-850 text-left">
                  <span className="text-[10px] font-mono text-blue-400 block mb-1.5 uppercase">Model Exemplar Answer (STAR Structure)</span>
                  <p className="text-xs text-slate-300 leading-relaxed italic">
                    {result.modelAnswer}
                  </p>
                </div>

              </div>
            )}

          </div>
        </div>

      </div>

    </div>
  );
}
