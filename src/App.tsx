import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ChatAssistant from "./components/ChatAssistant";
import LandingPage from "./components/LandingPage";
import CVBuilderPage from "./components/CVBuilderPage";
import DashboardPage from "./components/DashboardPage";
import JobMatchPage from "./components/JobMatchPage";
import InterviewPage from "./components/InterviewPage";
import RecruiterPage from "./components/RecruiterPage";
import PricingPage from "./components/PricingPage";
import AboutPage from "./components/AboutPage";
import ContactPage from "./components/ContactPage";
import BlogPage from "./components/BlogPage";
import AuthModal from "./components/AuthModal";
import { ResumeData, ATSAnalysisResult, MatchingJob } from "./types";
import { Award, Briefcase, Mail, MapPin, Phone, Sparkles } from "lucide-react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("landing");
  const [lang, setLang] = useState<"English" | "Khmer">("English");
  const [role, setRole] = useState<"candidate" | "recruiter">("candidate");
  const [authOpen, setAuthOpen] = useState(false);

  // Core Candidate resume data state
  const [resumeData, setResumeData] = useState<ResumeData>({
    fullName: "Saman Phyrum",
    title: "Senior React & UI Architect",
    email: "phyrum.dev@example.com",
    phone: "+855 12 345 678",
    location: "Phnom Penh, Cambodia",
    photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400",
    summary: "Dedicated Professional Developer with a strong emphasis on building highly fast, beautiful, responsive and cross-platform compatible client systems.",
    skills: ["React Core", "TypeScript", "Tailwind CSS v4", "NextJS App Router", "State Management (Zustand)"],
    experience: [
      {
        id: "exp-1",
        company: "VibeTech Cambodia Ltd. (Phnom Penh, Cambodia)",
        position: "Lead UI Developer",
        dateRange: "2024 - Present",
        description: "Engendered high-performance modular components with clean active rendering loops.\n• Design, test, and deploy interactive user interfaces for local and international clients operating in Cambodia.\n• Reduced page weight benchmarks by 25% using code splitting and lazy loading of key subcomponents.\n• Coordinated layout styling alignment specs with HR recruiters and designers."
      },
      {
        id: "exp-2",
        company: "Cambodia Tech Freelance Solutions (Phnom Penh & Siem Reap, Cambodia)",
        position: "Senior Freelance Full-Stack Developer",
        dateRange: "2022 - 2024",
        description: "Delivered customized high-quality software solutions and web interfaces for multi-tier enterprises and dynamic local startups across Cambodia.\n• Architected 10+ client websites using modern React, Tailwind CSS, and Node.js with exceptional response times.\n• Engineered secure real-time APIs for local e-commerce, streamlining transactional operations within Cambodia.\n• Handled end-to-end consulting, scoping, UI/UX prototyping, deployment, and cloud maintenance."
      },
      {
        id: "exp-3",
        company: "Anakut Creative Hub (Phnom Penh, Cambodia)",
        position: "Junior Web Developer",
        dateRange: "2020 - 2022",
        description: "Constructed customizable responsive layouts and landing sections.\n• Worked directly with client specifications in Cambodia, delivering 15+ production-ready SaaS dashboards on timeframe budgets.\n• Facilitated front-end integration with local Khmer language localization features."
      }
    ],
    education: [
      {
        id: "edu-1",
        school: "Royal University of Phnom Penh (RUPP)",
        degree: "B.S. Computer Science & Engineering",
        year: "2024"
      }
    ],
    language: "English"
  });

  // ATS Optimization and job matching analytical states
  const [atsResult, setAtsResult] = useState<ATSAnalysisResult | null>(null);
  const [globalScore, setGlobalScore] = useState<number>(78);
  const [savedJobs, setSavedJobs] = useState<MatchingJob[]>([]);

  const saveJob = (job: MatchingJob) => {
    // Avoid double inclusion
    const exists = savedJobs.some((j) => j.title === job.title && j.company === job.company);
    if (!exists) {
      setSavedJobs((prev) => [...prev, job]);
    }
  };

  const isKhmer = lang === "Khmer";

  // Dispatch current active view component
  const renderActivePage = () => {
    switch (currentPage) {
      case "landing":
        return <LandingPage lang={lang} setCurrentPage={setCurrentPage} setAuthOpen={setAuthOpen} />;
      case "builder":
        return (
          <CVBuilderPage
            lang={lang}
            resumeData={resumeData}
            setResumeData={setResumeData}
            atsResult={atsResult}
            setAtsResult={setAtsResult}
            setGlobalScore={setGlobalScore}
          />
        );
      case "dashboard":
        return (
          <DashboardPage
            lang={lang}
            score={globalScore}
            atsResult={atsResult}
            savedJobs={savedJobs}
            setSavedJobs={setSavedJobs}
          />
        );
      case "jobs":
        return (
          <JobMatchPage
            lang={lang}
            resumeData={resumeData}
            matchingJobs={atsResult?.matchingJobs || []}
            careerPath={atsResult?.careerPathRecommendations || []}
            salaryPred={atsResult?.salaryPrediction || null}
            saveJob={saveJob}
            savedJobs={savedJobs}
          />
        );
      case "interview":
        return <InterviewPage lang={lang} />;
      case "recruiter":
        return <RecruiterPage lang={lang} />;
      case "pricing":
        return <PricingPage lang={lang} setCurrentPage={setCurrentPage} />;
      case "about":
        return <AboutPage lang={lang} />;
      case "contact":
        return <ContactPage lang={lang} />;
      case "blog":
        return <BlogPage lang={lang} />;
      default:
        return <LandingPage lang={lang} setCurrentPage={setCurrentPage} setAuthOpen={setAuthOpen} />;
    }
  };

  return (
    <div id="cv-match-app-core" className="min-h-screen bg-slate-950 text-white flex flex-col justify-between select-none">
      
      {/* Top Universal Navbar component */}
      <Navbar
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        lang={lang}
        setLang={setLang}
        role={role}
        setRole={setRole}
        score={globalScore}
      />

      {/* Main viewport area */}
      <main className="flex-1 pb-16">
        {renderActivePage()}
      </main>

      {/* Modern Cupertino elegant bottom Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-12 px-4 sm:px-6 lg:px-8 text-xs text-slate-500" id="site-footer">
        <div className="mx-auto max-w-7xl grid grid-cols-1 md:grid-cols-4 gap-8 mb-8 text-left">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600 text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-sm font-extrabold text-white">CV Match AI</span>
            </div>
            <p className="text-slate-400">
              The premium Silicon Valley ecosystem focused on professional career development and smart recruitment pipelines.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Enterprise Suite</h4>
            <ul className="space-y-2 list-none p-0 m-0">
              <li><button onClick={() => setCurrentPage("recruiter")} className="hover:text-blue-400 font-semibold cursor-pointer">Candidate Screening Engine</button></li>
              <li><button onClick={() => setCurrentPage("pricing")} className="hover:text-blue-400 font-semibold cursor-pointer">Enterprise Licensing Mode</button></li>
              <li><button onClick={() => setCurrentPage("contact")} className="hover:text-blue-400 font-semibold cursor-pointer">Partner integrations</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Candidate Workspace</h4>
            <ul className="space-y-2 list-none p-0 m-0">
              <li><button onClick={() => setCurrentPage("builder")} className="hover:text-blue-400 font-semibold cursor-pointer">AI CV Optimizer Builder</button></li>
              <li><button onClick={() => setCurrentPage("jobs")} className="hover:text-blue-400 font-semibold cursor-pointer">Smart matching vacant logs</button></li>
              <li><button onClick={() => setCurrentPage("interview")} className="hover:text-blue-400 font-semibold cursor-pointer">Interactive STAR voice mocks</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-white mb-3">Sponsorship and Support</h4>
            <ul className="space-y-2 list-none p-0 m-0">
              <li><button onClick={() => setCurrentPage("about")} className="hover:text-blue-400 font-semibold cursor-pointer">About platforms mission</button></li>
              <li><button onClick={() => setCurrentPage("blog")} className="hover:text-blue-400 font-semibold cursor-pointer">Creative Career blogs</button></li>
              <li><button onClick={() => setCurrentPage("contact")} className="hover:text-blue-400 font-semibold cursor-pointer">Technical Client assistance</button></li>
            </ul>
          </div>
        </div>

        <div className="mx-auto max-w-7xl pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10.5px]">
          <p>© 2026 CV Match AI. Constructed with professional high-gradient responsive guidelines. Every target complies with ATS algorithms.</p>
          <div className="flex gap-4">
            <button className="hover:text-white cursor-pointer">Security matrices</button>
            <span>&bull;</span>
            <button className="hover:text-white cursor-pointer">Terms of operations</button>
          </div>
        </div>
      </footer>

      {/* Floating Interactive Chat Career Coach Advisor */}
      <ChatAssistant lang={lang} userProfile={resumeData} />

      {/* Secure AuthModal container wrapper dialog */}
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        lang={lang}
        setRole={setRole}
        setCurrentPage={setCurrentPage}
      />

    </div>
  );
}
