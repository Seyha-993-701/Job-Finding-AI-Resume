import React, { useState } from "react";
import { Sparkles, ArrowRight, FileText, CheckCircle, Zap, Shield, Play, Briefcase, Award, TrendingUp, HelpCircle, Star, Quote } from "lucide-react";

interface LandingPageProps {
  lang: "English" | "Khmer";
  setCurrentPage: (page: string) => void;
  setAuthOpen: (open: boolean) => void;
}

export default function LandingPage({ lang, setCurrentPage, setAuthOpen }: LandingPageProps) {
  const isKhmer = lang === "Khmer";
  
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const stats = [
    { number: "98.4%", label: isKhmer ? "អត្រាជោគជ័យ ATS" : "ATS Optimisation Rate" },
    { number: "250K+", label: isKhmer ? "អ្នកប្រើប្រាស់សរុប" : "Global Candidates" },
    { number: "40%", label: isKhmer ? "អត្រាដំឡើងប្រាក់ខែ" : "Average Salary Uplift" },
    { number: "15M+", label: isKhmer ? "ឱកាសការងារសរុប" : "AI Matches Delivered" },
  ];

  const features = [
    {
      icon: <Sparkles className="h-5 w-5 text-blue-400" />,
      title: isKhmer ? "កម្មវិធីបង្កើត CV វៃឆ្លាត" : "AI-Powered CV Builder",
      description: isKhmer 
        ? "បង្កើតប្រវត្តិរូបសង្ខេបកម្រិតខ្ពស់ជាមួយការណែនាំតាមពេលវេលាជាក់ស្តែង និងស្វែងរកចំណុចខ្វះខាតភ្លាមៗ។"
        : "Dynamic templates optimized to easily pass modern applicant tracking filters with dynamic suggestions.",
    },
    {
      icon: <FileText className="h-5 w-5 text-indigo-400" />,
      title: isKhmer ? "ការត្រួតពិនិត្យពិន្ទុ ATS" : "ATS Score Audit",
      description: isKhmer 
        ? "វិភាគនិងផ្តល់ពិន្ទុភ្លាមៗសម្រាប់ CV របស់អ្នកធៀបនឹងតម្រូវការទីផ្សារការងារពិតប្រាកដ។"
        : "Instantly upload and compare resume documents against live recruiter databases to pinpoint gaps.",
    },
    {
      icon: <TrendingUp className="h-5 w-5 text-emerald-400" />,
      title: isKhmer ? "ការណែនាំគន្លងអាជីព" : "AI Job Matchmaking",
      description: isKhmer 
        ? "ស្វែងរកការងារដែលស័ក្តិសមបំផុតជាមួយសមត្ថភាពរបស់អ្នក និងទទួលបានការព្យាករណ៍ប្រាក់ខែយ៉ាងត្រឹមត្រូវ។"
        : "Smart matches leveraging skills models and machine learning to map vacancies in seconds.",
    },
    {
      icon: <Zap className="h-5 w-5 text-amber-400" />,
      title: isKhmer ? "ប្រព័ន្ធវាស់ស្ទង់ការសម្ភាសន៍" : "Interactive Interview Coach",
      description: isKhmer 
        ? "ហ្វឹកហាត់សម្ភាសន៍សំឡេងស្គាល់កំហុស និងទទួលបានពិន្ទុវាយតម្លៃ feedback ភ្លាមៗពី AI។"
        : "Speak or type answers in custom HR environments to receive performance statistics using STAR formula.",
    }
  ];

  const testimonials = [
    {
      name: isKhmer ? "សាន រតនា" : "Rotana San",
      role: isKhmer ? "អ្នកអភិវឌ្ឍន៍គេហទំព័រជាន់ខ្ពស់" : "Lead Frontend Engineer",
      company: "Cambodia Tech Hub",
      quote: isKhmer 
        ? "CV Match AI បានជួយអោយខ្ញុំបង្កើនពិន្ទុ CV របស់ខ្ញុំ និងទទួលបានការសម្ភាសន៍ការងារជាមួយក្រុមហ៊ុនធំៗក្នុងពេលតែមួយសប្តាហ៍ប៉ុណ្ណោះ។"
        : "Incredible UX. The ATS analysis fixed grammar slip-ups and highlighted target tags that landed me invitations to global remote consultancies.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80"
    },
    {
      name: isKhmer ? "លីម សុខា" : "Sokha Lim",
      role: isKhmer ? "អ្នករចនា UI/UX ឯករាជ្យ" : "Freelance UI/UX Director",
      company: "SaaS Studio Asia",
      quote: isKhmer 
        ? "មុខងារហ្វឹកហាត់សម្ភាសន៍គឺជាចំណុចល្អផ្តាច់គេ! វាជួយដោះស្រាយការភ័យខ្លាចក្នុងការនិយាយភាសាអង់គ្លេស និងជួយអោយខ្ញុំឆ្លើយបានយ៉ាងជឿជាក់។"
        : "The voice mock interview gave me metrics I didn't know existed. I highly recommend it to senior tech specialists seeking step-up salaries.",
      rating: 5,
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&auto=format&fit=crop&q=80"
    }
  ];

  const faqList = [
    {
      q: isKhmer ? "តើ CV Match AI ដំណើរការដូចម្តេច?" : "How does the AI optimize my ATS score?",
      a: isKhmer 
        ? "ប្រព័ន្ធប្រើប្រាស់គំរូភាសាធំ (Gemini Large Language Model) ដើម្បីអាន CV របស់អ្នក បន្ទាប់មកប្រៀបធៀបវាទៅនឹងតម្រូវការការងារពិតៗ ព្រមទាំងផ្តល់អនុសាសន៍កែសម្រួលដើម្បីឱ្យឆ្លងផុតការចម្រោះ (ATS Screen) ដោយស្វ័យប្រវត្ត។"
        : "Our model scans your document exactly like recruiter software. It identifies search density gaps, recommends action verbs, fixes weak statements, and provides dynamic enhancements in real-time."
    },
    {
      q: isKhmer ? "តើខ្ញុំអាចនាំចេញ CV ទៅជា PDF បានទេ?" : "Can I export my finished document as a high-quality PDF?",
      a: isKhmer 
        ? "បាទ/ចាស! អ្នកអាចធ្វើការរចនា រៀបរៀង និងនាំចេញប្រវត្តិរូបសង្ខេបដែលកែសម្រួលរួចជាឯកសារ PDF ដែលមានគុណភាពខ្ពស់ និងរចនាសម្ព័ន្ធស្អាតស័ក្តិសមបំផុតសម្រាប់ប្រើការភ្លាមៗ។"
        : "Absolutely! The CV Builder supports formatting layouts, auto-alignment, and direct single-click pristine browser rendering outputs ready for physical applications."
    },
    {
      q: isKhmer ? "តើមុខងារ Mock Interview មានសុវត្ថិភាពទេ?" : "Is the mock interview feedback personalized?",
      a: isKhmer 
        ? "ពិតជាត្រឹមត្រូវ! ប្រព័ន្ធ AI នឹងផ្តល់ពិន្ទុ និងការកែលម្អលើចម្លើយរបស់អ្នកដោយផ្អែកលើទម្រង់ការងារ និងកម្រិតជំនាញរបស់អ្នក ដើម្បីធានាថាអ្នកនឹងត្រៀមខ្លួនរួចរហោចសម្រាប់ការសម្ភាសន៍ពិតប្រាកដ។"
        : "Yes. The trainer evaluates custom responses tailored to specific job descriptions using structural algorithms to provide a simulated human-resource scorecard."
    }
  ];

  return (
    <div id="landing-page-parent" className="relative min-h-screen bg-slate-950 text-white overflow-hidden">
      
      {/* Dynamic Background Gradients Glow Effects */}
      <div className="absolute top-[-10%] left-[-15%] h-[40rem] w-[40rem] rounded-full bg-blue-600/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[-10%] h-[35rem] w-[35rem] rounded-full bg-indigo-500/10 blur-[110px] pointer-events-none" />

      {/* Hero Container */}
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-20 sm:px-6 lg:px-8" id="hero-section">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 md:pt-8">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Soft high-contrast badge */}
            <div className="inline-flex max-w-fit items-center gap-2 rounded-full border border-blue-500/20 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold text-blue-400">
              <Sparkles className="h-4 w-4 text-blue-300 animate-pulse" />
              <span>
                {isKhmer 
                  ? "សាកល្បងវេទិកាបង្កើតអាជីព AI ជំនាន់ថ្មីបំផុត" 
                  : "THE SENSEI FOR NEXT-GEN RESUMES"}
              </span>
            </div>

            {/* Title Line */}
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl text-white leading-tight">
              {isKhmer ? (
                <>
                  កសាងអាជីពដ៏អស្ចារ្យ <br/>
                  ជាមួយ <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-300 bg-clip-text text-transparent">CV Match AI</span>
                </>
              ) : (
                <>
                  Supercharge Your Next <br/>
                  Career Step with <span className="bg-gradient-to-r from-blue-400 via-indigo-300 to-sky-400 bg-clip-text text-transparent">Creative AI</span>
                </>
              )}
            </h1>

            {/* Description Paragraph */}
            <p className="text-slate-400 text-sm sm:text-base leading-relaxed max-w-xl">
              {isKhmer ? (
                "បង្កើតប្រវត្តិរូបសង្ខេបកម្រិតអាជីព វិភាគពិន្ទុ ATS, ហ្វឹកហាត់សម្ភាសន៍ការងារជាមួយបញ្ញាសិប្បនិម្មិត និងស្វែងយល់ពីឱកាសការងារកំពុងពេញនិយមក្នុងពេលតែមួយ។ ស័ក្តិសមបំផុតសម្រាប់និស្សិត អ្នកទើបបញ្ចប់ការសិក្សា និងអ្នកអាជីពទូទៅ។"
              ) : (
                "The unified platform to draft elite CVs, evaluate recruitment keywords, run mock voice interrogations, and trigger personalized vacancy matching with Silicon Valley tier technologies."
              )}
            </p>

            {/* Call To Actions */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-3">
              <button
                id="hero-start-btn"
                onClick={() => setCurrentPage("builder")}
                className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-xl shadow-blue-500/20 hover:from-blue-500 hover:to-indigo-500 transition-all cursor-pointer"
              >
                <span>{isKhmer ? "កសាង CV របស់អ្នកឥឡូវនេះ" : "Build Your AI Resume"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                id="hero-demo-btn"
                onClick={() => setCurrentPage("interview")}
                className="flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-900/60 px-6 py-3.5 text-sm font-semibold text-slate-200 hover:bg-slate-800 hover:text-white transition cursor-pointer"
              >
                <Play className="h-4 w-4 text-emerald-400 fill-emerald-400" />
                <span>{isKhmer ? "សាកល្បងសម្ភាសន៍ AI" : "Practice Mock Interview"}</span>
              </button>
            </div>

            {/* Key badges inline flow */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-6 border-t border-slate-900">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle className="h-4 w-4 text-emerald-400" />
                <span>{isKhmer ? "មិនចាំបាច់មានក្រេឌីតកាត" : "No credit card required"}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle className="h-4 w-4 text-indigo-400" />
                <span>{isKhmer ? "បកប្រែជាភាសាខ្មែរភ្លាមៗ" : "Khmer & English enabled"}</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <CheckCircle className="h-4 w-4 text-blue-400" />
                <span>{isKhmer ? "សមស្របតាមស្តង់ដារ ATS" : "100% ATS Compliant"}</span>
              </div>
            </div>

          </div>

          {/* Hero Right Interactive Illustration Graphic */}
          <div className="lg:col-span-5 relative" id="hero-illustration">
            <div className="relative rounded-2xl border border-slate-800/80 bg-slate-900/40 p-6 shadow-2xl backdrop-blur-md overflow-hidden">
              <div className="absolute top-0 right-0 h-20 w-20 bg-indigo-500/10 rounded-full blur-2xl" />
              
              {/* Fake dashboard headers */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-red-500/80" />
                  <span className="h-3 w-3 rounded-full bg-amber-500/80" />
                  <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
                </div>
                <span className="text-[10px] font-mono text-slate-500">RESUME_OPTIMIZER.EXE</span>
              </div>

              {/* Dynamic ATS visual simulation ring */}
              <div className="flex flex-col items-center justify-center py-6 bg-slate-950/80 rounded-xl border border-slate-800 p-4 relative">
                <div className="relative flex h-28 w-28 items-center justify-center rounded-full border-4 border-slate-800">
                  <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin duration-3000" />
                  <div className="text-center">
                    <span className="text-3xl font-extrabold text-white">92</span>
                    <span className="text-slate-400 text-xs">/100</span>
                  </div>
                </div>
                <div className="text-center mt-4">
                  <p className="text-xs font-semibold text-emerald-400 flex items-center gap-1 justify-center">
                    <Sparkles className="h-3 w-3 text-emerald-400" />
                    {isKhmer ? "ពិន្ទុ ATS ល្អអស្ចារ្យ" : "Strong ATS Compliance"}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {isKhmer ? "សមស្របទៅនឹងការងារផ្នែក Web Developer" : "Optimized for Senior UI Developer roles"}
                  </p>
                </div>
              </div>

              {/* Skill gap items mockup tags */}
              <div className="mt-4 space-y-2.5">
                <p className="text-xs font-semibold text-slate-300 text-left">
                  {isKhmer ? "ពាក្យគន្លឹះគួរបន្ថែម (Suggested Tags):" : "Auto-Identified Skill Gaps:"}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 text-[10px] text-emerald-400 font-mono">
                    + React Server Components
                  </span>
                  <span className="rounded-md bg-emerald-500/10 border border-emerald-500/20 px-2 py-1 text-[10px] text-emerald-400 font-mono">
                    + Jest Integration Testing
                  </span>
                  <span className="rounded-md bg-blue-500/10 border border-blue-500/20 px-2 py-1 text-[10px] text-blue-400 font-mono">
                    ✓ Tailwind CSS v4
                  </span>
                </div>
              </div>

              {/* Micro interactive recruiter dialogue box mockup */}
              <div className="mt-4 rounded-lg bg-slate-950/50 p-3 border border-slate-800 flex items-center gap-3">
                <div className="h-8 w-8 rounded-full bg-indigo-600/30 border border-indigo-500/40 flex items-center justify-center text-xs text-indigo-300 font-bold shrink-0">
                  HR
                </div>
                <div className="text-left">
                  <p className="text-[11px] font-semibold text-white">CamDev HR Team</p>
                  <p className="text-[10px] text-slate-400 truncate">
                    "Hi! We loved your AI-optimized portfolio format. Can you meet on Friday?"
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Trusted Companies Section */}
      <div className="border-y border-slate-900 bg-slate-950/40 py-8" id="partners-section">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-500">
            {isKhmer ? "គាំទ្រនិងជឿទុកចិត្តដោយដៃគូសំខាន់ៗ" : "Empowering candidates worldwide from top tech companies"}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6 opacity-60 grayscale hover:grayscale-0 transition-all duration-300">
            <span className="text-sm font-extrabold tracking-wide text-slate-300">GOOGLE CLOUD</span>
            <span className="text-sm font-extrabold tracking-wide text-slate-300">CAMBODIA INNOVATION</span>
            <span className="text-sm font-extrabold tracking-wide text-slate-300">VIBETECH LTD</span>
            <span className="text-sm font-bold tracking-wide text-slate-300">SMART AXIATA</span>
            <span className="text-sm font-extrabold tracking-wide text-slate-300">DEVELOPER COOPERATIVE</span>
          </div>
        </div>
      </div>

      {/* Numerical Stats Dashboard Row */}
      <div className="py-16 bg-slate-950" id="stats-banner-landing">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {stats.map((stat, idx) => (
              <div key={idx} className="rounded-2xl border border-slate-900 bg-slate-900/30 p-6 text-center">
                <p className="text-3xl font-extrabold text-blue-400 sm:text-4xl">{stat.number}</p>
                <p className="mt-1 text-xs text-slate-400 font-medium uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Showcase Panel */}
      <div className="py-20 bg-slate-900/20 border-t border-slate-900" id="features-showcase">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              {isKhmer ? "ដំណើរការលឿន ងាយស្រួល និងវៃឆ្លាត" : "Next-Generation AI Modules"}
            </h2>
            <p className="mt-3 text-sm text-slate-400">
              {isKhmer 
                ? "រាល់ឧបករណ៍ទាំងអស់ត្រូវបានបង្កើតឡើងដើម្បីកាត់បន្ថយពេលវេលាស្វែងរកការងារ និងបង្កើនគុណភាពនៃការបង្ហាញខ្លួនរបស់អ្នកទៅកាន់និយោជក។"
                : "A unified fullscale career development workspace constructed for streamlined navigation and automated outcomes."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((feat, idx) => (
              <div
                key={idx}
                className="group relative rounded-2xl border border-slate-800 bg-slate-950/40 p-6 hover:border-blue-500/20 hover:bg-slate-900/50 transition-all duration-300"
              >
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 group-hover:bg-blue-600/10 group-hover:text-blue-400 transition-colors">
                  {feat.icon}
                </div>
                <h3 className="text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                  {feat.title}
                </h3>
                <p className="mt-2 text-xs text-slate-400 leading-relaxed">
                  {feat.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Interactive AI Live Demo Simulation */}
      <div className="py-20 bg-slate-950" id="live-demo-section">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-blue-500/20 bg-gradient-to-b from-slate-900 to-slate-950 p-6 sm:p-10 shadow-2xl relative">
            <div className="absolute top-0 left-12 h-px w-2/3 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
            
            <div className="flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="flex-1 space-y-4 text-left">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 px-2.5 py-1 text-[11px] text-emerald-400 font-semibold uppercase">
                  <span>Interactive Quick demo</span>
                </div>
                <h3 className="text-2xl font-bold text-white">
                  {isKhmer ? "សាកល្បងបង្កើនគុណភាពប្រយោគ CV" : "Instant AI One-Click Optimizer"}
                </h3>
                <p className="text-xs text-slate-400">
                  {isKhmer 
                    ? "សាកល្បងវាយប្រយោគធម្មតារបស់អ្នក ដើម្បីមើលថាតើ AI បំលែងវាជាប្រយោគទាក់ទាញភ្នាក់ងារជ្រើសរើសបុគ្គលិកដោយរបៀបណា។"
                    : "Experience how CV Match AI transforms simple task notes into quantitative achievement metrics optimized for human resources."}
                </p>

                <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
                  <span className="text-[10px] uppercase font-mono text-slate-500 block">Original Input:</span>
                  <p className="text-xs italic text-slate-300">"I coded a website page for students."</p>
                  
                  <span className="text-[10px] uppercase font-mono text-blue-500 block pt-1">Optimized Output:</span>
                  <p className="text-xs font-semibold text-blue-400 flex items-start gap-1">
                    <Sparkles className="h-3 w-3 shrink-0 text-amber-400 mt-0.5" />
                    <span>"Engineered user-centric academic portal using React v19, resulting in 4,200 active monthly student registrations and improving response rate by 22%."</span>
                  </p>
                </div>

                <button
                  id="direct-builder-cta"
                  onClick={() => setCurrentPage("builder")}
                  className="inline-flex items-center gap-1 text-xs text-blue-400 font-bold hover:text-blue-300 transition"
                >
                  <span>{isKhmer ? "សាកល្បងបង្កើតពិតប្រាកដ" : "Go to interactive builder"}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Mini visual element */}
              <div className="w-full md:w-64 flex flex-col gap-3">
                <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold text-slate-300">Resume Metrics</span>
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400">+14% Improvement</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-400">Word Density</span>
                        <span className="text-slate-200">Optimal</span>
                      </div>
                      <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-emerald-500 h-full w-[85%]" />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between text-[11px] mb-1">
                        <span className="text-slate-400">Action Verbs Usage</span>
                        <span className="text-slate-200">Critical Gaps Solved</span>
                      </div>
                      <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-blue-500 h-full w-[90%]" />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-xl bg-slate-950 border border-slate-800 p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Award className="h-4 w-4 text-amber-400" />
                    <span className="text-xs font-bold text-white">Get Recruiter Certified</span>
                  </div>
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Testimonials section */}
      <div className="py-20 bg-slate-900/10 border-t border-slate-900" id="testimonials">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-14">
            <h2 className="text-3xl font-bold tracking-tight text-white">
              {isKhmer ? "ជោគជ័យពីអ្នកប្រើប្រាស់ពិតៗ" : "Candidate Success Chronicles"}
            </h2>
            <p className="mt-2 text-xs text-slate-400">
              {isKhmer 
                ? "ស្តាប់ការលើកឡើងរបស់សិស្ស និស្សិតបញ្ចប់ការសិក្សា និងអ្នកធ្វើការឯករាជ្យដែលបានជោគជ័យជាមួយប្រព័ន្ធរបស់យើង។"
                : "Real careers updated, vetted positions secured, and professional transitions streamlined."}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {testimonials.map((test, i) => (
              <div key={i} className="rounded-2xl border border-slate-800 bg-slate-950/40 p-6 relative">
                <Quote className="absolute top-4 right-4 h-8 w-8 text-slate-800 pointer-events-none" />
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(test.rating)].map((_, rIdx) => (
                    <Star key={rIdx} className="h-3.5 w-3.5 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs sm:text-sm text-slate-300 italic leading-relaxed mb-6">
                  "{test.quote}"
                </p>
                <div className="flex items-center gap-3 border-t border-slate-900 pt-4">
                  <img
                    src={test.avatar}
                    alt={test.name}
                    className="h-10 w-10 rounded-full object-cover border border-slate-800"
                  />
                  <div className="text-left">
                    <p className="text-xs font-bold text-white">{test.name}</p>
                    <p className="text-[10px] text-slate-400 leading-none mt-1">
                      {test.role} &mdash; <span className="text-slate-500">{test.company}</span>
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Structured FAQ Accordion Section */}
      <div className="py-20 bg-slate-950 border-t border-slate-900" id="faq-section">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-center text-white sm:text-3xl mb-10">
            {isKhmer ? "សំណួរដែលសួរញឹកញាប់" : "Frequently Answered Questions"}
          </h2>

          <div className="space-y-4">
            {faqList.map((faq, index) => {
              const active = activeFaq === index;
              return (
                <div
                  key={index}
                  className="rounded-xl border border-slate-850 bg-slate-900/10 overflow-hidden transition"
                >
                  <button
                    id={`faq-trigger-${index}`}
                    onClick={() => setActiveFaq(active ? null : index)}
                    className="flex w-full items-center justify-between p-4 text-left font-semibold text-slate-200 select-none hover:text-white transition cursor-pointer"
                  >
                    <span className="text-xs sm:text-sm">{faq.q}</span>
                    <HelpCircle className={`h-4 w-4 shrink-0 transition-transform ${active ? "text-blue-400 rotate-180" : "text-slate-500"}`} />
                  </button>
                  {active && (
                    <div className="px-4 pb-4 text-xs text-slate-400 leading-relaxed border-t border-slate-900 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Call to action card footer zone */}
      <div className="py-16 bg-slate-950" id="cta-footer-hero">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="rounded-3xl bg-gradient-to-tr from-blue-900/30 to-indigo-900/20 border border-slate-800 p-8 sm:p-12 text-center relative overflow-hidden">
            <div className="absolute top-10 left-10 h-32 w-32 bg-blue-500/10 rounded-full blur-3xl" />
            <h3 className="text-2xl font-bold sm:text-3xl text-white">
              {isKhmer ? "តើអ្នកត្រៀមខ្លួនសម្រាប់អាជីពបន្ទាប់ហើយឬនៅ?" : "Start Crafting Your Dream Career Today"}
            </h3>
            <p className="mt-4 text-xs text-slate-400 max-w-md mx-auto">
              {isKhmer 
                ? "ចូលរួមជាមួយសិស្សានុសិស្សនិងអ្នកអាជីពរាប់ម៉ឺននាក់ដែលទទួលបានភាពជោគជ័យជាមួយប្រព័ន្ធស្វែងរកការងារ និងបង្កើត CV វៃឆ្លាតរបស់យើង។"
                : "No complex configuration. Simply enter details, run optimization algorithms & matching systems instantly."}
            </p>
            <div className="mt-6 flex justify-center gap-3">
              <button
                id="footer-start-now-btn"
                onClick={() => setCurrentPage("builder")}
                className="rounded-xl bg-blue-600 hover:bg-blue-500 px-6 py-3 text-xs font-semibold text-white shadow-xl cursor-pointer"
              >
                {isKhmer ? "ចាប់ផ្តើមដោយឥតគិតថ្លៃ" : "Get Started Free"}
              </button>
              <button
                id="footer-pricing-btn"
                onClick={() => setCurrentPage("pricing")}
                className="rounded-xl border border-slate-800 bg-slate-900/60 hover:bg-slate-800 px-6 py-3 text-xs font-semibold text-slate-200 cursor-pointer"
              >
                {isKhmer ? "មើលកញ្ចប់តម្លៃ" : "View Pricing"}
              </button>
            </div>
          </div>
        </div>
      </div>

    </div>
  );
}
