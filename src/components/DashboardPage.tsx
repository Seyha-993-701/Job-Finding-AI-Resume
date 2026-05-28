import React, { useState } from "react";
import { Sparkles, TrendingUp, Award, Clock, Star, Bell, CheckCircle2, ChevronRight, FileText, BarChart2, Briefcase, Trash2 } from "lucide-react";
import { JobApplication, ATSAnalysisResult } from "../types";

interface DashboardPageProps {
  lang: "English" | "Khmer";
  score: number;
  atsResult: ATSAnalysisResult | null;
  savedJobs: any[];
  setSavedJobs: React.Dispatch<React.SetStateAction<any[]>>;
}

export default function DashboardPage({
  lang,
  score,
  atsResult,
  savedJobs,
  setSavedJobs,
}: DashboardPageProps) {
  const isKhmer = lang === "Khmer";

  // Mock initial applications state
  const [applications, setApplications] = useState<JobApplication[]>([
    {
      id: "app-1",
      title: "Senior React Engineer",
      company: "VibeTech Cambodia Ltd.",
      status: "interviewing",
      date: "2026-05-24",
      salary: "$1,300 - $1,700"
    },
    {
      id: "app-2",
      title: "UI/UX Front Architect",
      company: "CamDev Agency Studio",
      status: "applied",
      date: "2026-05-27",
      salary: "$1,100"
    },
    {
      id: "app-3",
      title: "Junior fullstack specialist",
      company: "Anakut Digital Solution",
      status: "reviewing",
      date: "2026-05-20",
      salary: "$850"
    }
  ]);

  // Notifications State
  const [notifications, setNotifications] = useState([
    { id: 1, text: isKhmer ? "CV របស់អ្នកទើបតែត្រូវបានកែលម្អដោយជោគជ័យ។" : "Your resume score improved to 92%!", type: "success" },
    { id: 2, text: isKhmer ? "ក្រុមហ៊ុន VibeTech ចង់ជួបសម្ភាសន៍ការងារជាមួយអ្នក។" : "CamDev recruitment reviewed your React profile.", type: "info" }
  ]);

  const removeApplication = (id: string) => {
    setApplications(prev => prev.filter(app => app.id !== id));
  };

  const removeSavedJob = (idx: number) => {
    setSavedJobs(prev => prev.filter((_, i) => i !== idx));
  };

  return (
    <div id="candidate-dashboard" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Upper Welcoming Block */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight sm:text-3xl">
            {isKhmer ? "ផ្ទាំងបញ្ជាគ្រប់គ្រងអាជីព" : "Professional Career Hub"}
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isKhmer 
              ? "ពិនិត្យមើលស្ថិតិការស្វែងរកការងារ ពិន្ទុឯកសារ CV របស់អ្នក និងការជូនដំណឹងពីនិយោជកផ្សេងៗ។"
              : "Synchronize application records, pipeline progress checklists, and real-time alerts."}
          </p>
        </div>

        {/* Live Date Block mockup */}
        <div className="rounded-lg bg-slate-900 border border-slate-800 px-4 py-2 font-mono text-xs text-slate-400 flex items-center gap-2">
          <Clock className="h-4 w-4 text-blue-400" />
          <span>System Status: Synchronized</span>
        </div>
      </div>

      {/* Grid of Key Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        
        {/* ATS Score display */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-10 w-10 bg-blue-500/10 rounded-full blur-xl" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">CV SCORECARD</span>
            <Award className="h-4 w-4 text-blue-400" />
          </div>
          <p className="text-2xl font-extrabold text-blue-400 mt-2">{score}%</p>
          <p className="text-[10px] text-slate-400 mt-1">
            {score >= 80 ? (isKhmer ? "កម្រិតឆ្លងកាត់ការចម្រោះ" : "Excellent ATS conformity") : (isKhmer ? "ត្រូវការការបង្កើនពិន្ទុ" : "Incomplete or weak details")}
          </p>
        </div>

        {/* Applications Track */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-10 w-10 bg-indigo-500/10 rounded-full blur-xl" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">APPLICATIONS</span>
            <TrendingUp className="h-4 w-4 text-indigo-400" />
          </div>
          <p className="text-2xl font-extrabold text-indigo-400 mt-2">{applications.length}</p>
          <p className="text-[10px] text-slate-400 mt-1">
            {isKhmer ? "ភ្នាក់ងារកំពុងត្រួតពិនិត្យ" : "Active matching in pipeline"}
          </p>
        </div>

        {/* Saved Jobs count */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-10 w-10 bg-emerald-500/10 rounded-full blur-xl" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">SAVED VACANCIES</span>
            <Star className="h-4 w-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-extrabold text-emerald-400 mt-2">{savedJobs.length}</p>
          <p className="text-[10px] text-slate-400 mt-1">
            {isKhmer ? "រង់ចាំការដាក់ពាក្យ" : "Awaiting cover letter actions"}
          </p>
        </div>

        {/* Dynamic notifications box */}
        <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5 relative overflow-hidden">
          <div className="absolute top-0 right-0 h-10 w-10 bg-amber-500/10 rounded-full blur-xl" />
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-mono text-slate-500 uppercase tracking-widest block">ALERTS RECEIVED</span>
            <Bell className="h-4 w-4 text-amber-500" />
          </div>
          <p className="text-2xl font-extrabold text-amber-500 mt-2">{notifications.length}</p>
          <p className="text-[10px] text-slate-400 mt-1">
            {isKhmer ? "សារមិនទាន់អាន" : "Realtime AI advisory recommendations"}
          </p>
        </div>

      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column - Pipelines tracker & Saved Jobs */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Active Applications Pipeline Card */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
            <h3 className="text-base font-bold text-white mb-4 flex items-center gap-2">
              <Briefcase className="h-4 w-4 text-blue-400" />
              <span>{isKhmer ? "ដំណើរការនៃការដាក់ពាក្យរបស់ខ្ញុំ" : "Active Application Pipeline"}</span>
            </h3>

            <div className="space-y-3.5">
              {applications.length === 0 ? (
                <div className="text-center py-8 text-slate-500 text-xs">
                  {isKhmer ? "គ្មានគម្រោងការងារសកម្មនៅឡើយ" : "All submissions cleared."}
                </div>
              ) : (
                applications.map((app) => (
                  <div key={app.id} className="p-4 rounded-xl bg-slate-950/70 border border-slate-850 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="text-left">
                      <p className="text-xs font-bold text-white">{app.title}</p>
                      <p className="text-[11px] text-slate-400 mt-1">{app.company} &bull; <span className="text-[10px] font-mono text-slate-500">{app.salary}</span></p>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-3 border-t border-slate-900 pt-3 sm:pt-0 sm:border-0">
                      
                      {/* Pipeline badge styling depends on state */}
                      <span className={`text-[10px] font-semibold uppercase px-2.5 py-1 rounded-full ${
                        app.status === "interviewing" 
                          ? "bg-amber-500/10 border border-amber-500/20 text-amber-400 animate-pulse"
                          : app.status === "reviewing"
                          ? "bg-blue-500/10 border border-blue-500/20 text-blue-400"
                          : "bg-slate-800 border border-slate-700 text-slate-350"
                      }`}>
                        {app.status}
                      </span>

                      <button
                        id={`cancel-app-${app.id}`}
                        onClick={() => removeApplication(app.id)}
                        className="text-[11px] text-slate-500 hover:text-red-400 p-1.5 transition"
                        title="Remove tracking"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Quick AI Career Goal Tracking list */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-6">
            <h3 className="text-base font-bold text-white mb-3 flex items-center gap-1.5">
              <TrendingUp className="h-4.5 w-4.5 text-blue-400" />
              <span>{isKhmer ? "ការតាមដានការអភិវឌ្ឍន៍អាជីព" : "AI Recommended Career Benchmarks"}</span>
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Our models have synthesized your profiles and recommended target skills checkpoints.
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-300">ATS Optimization Goal (Pass rate &gt;85%)</span>
                  <span className="font-mono text-blue-400 font-bold">{score}% / 85%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-full transition-all duration-500" style={{ width: `${Math.min(score, 100)}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-300">Mock Interview Score Integration</span>
                  <span className="font-mono text-emerald-400 font-bold">82% / 90%</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div className="bg-emerald-500 h-full" style={{ width: "82%" }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs mb-1.5">
                  <span className="font-semibold text-slate-300">Core Vacancy Gaps (Next.js & TypeScript tests)</span>
                  <span className="font-mono text-indigo-400 font-bold">1/3 Certified</span>
                </div>
                <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                  <div className="bg-indigo-500 h-full" style={{ width: "33%" }} />
                </div>
              </div>
            </div>
          </div>

        </div>

        {/* Right column - Alerts box & Saved Jobs section */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Alerts Card */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
            <span className="text-[10px] font-mono text-slate-400 block mb-3 uppercase tracking-wider">Live System Advisories</span>

            <div className="space-y-2.5">
              {notifications.map((n) => (
                <div key={n.id} className="p-3 bg-slate-950 rounded-lg text-xs leading-normal border border-slate-850 flex items-start gap-2.5">
                  <Bell className="h-3.5 w-3.5 text-amber-400 shrink-0 mt-0.5" />
                  <span className="text-slate-300">{n.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Saved Vacancies list widget */}
          <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-5">
            <span className="text-[10px] font-mono text-slate-405 block mb-3 uppercase tracking-wider">Bookmarks</span>

            {savedJobs.length === 0 ? (
              <div className="text-center py-6 text-slate-600 text-xs">
                No saved vacanies bookmarked.
              </div>
            ) : (
              <div className="space-y-2.5">
                {savedJobs.map((j, i) => (
                  <div key={i} className="p-3 bg-slate-950 rounded-lg border border-slate-850 flex justify-between items-start gap-2">
                    <div className="text-left">
                      <p className="text-[11px] font-bold text-white">{j.title}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">{j.company} &bull; <span className="text-[9px] font-mono text-indigo-400">{j.salaryRange}</span></p>
                    </div>

                    <button
                      id={`del-saved-${i}`}
                      onClick={() => removeSavedJob(i)}
                      className="text-slate-500 hover:text-red-400 text-[10px]"
                      title="Remove bookmark"
                    >
                      &times;
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

      </div>

    </div>
  );
}
