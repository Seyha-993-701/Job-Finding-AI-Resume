import React, { useState } from "react";
import { Sparkles, Shield, Search, Filter, Calendar, CheckSquare, Award, RefreshCw, UserPlus, FileText, ArrowUpRight, HelpCircle } from "lucide-react";
import { CandidateProfile } from "../types";

interface RecruiterPageProps {
  lang: "English" | "Khmer";
}

export default function RecruiterPage({ lang }: RecruiterPageProps) {
  const isKhmer = lang === "Khmer";

  // Mock recruiter candidates state
  const [candidates, setCandidates] = useState<CandidateProfile[]>([
    {
      id: "cand-1",
      fullName: "Nguon Seyha",
      title: "Senior React Engineer",
      headline: "Experienced front developer, expert in hooks, Tailwind CSS v4 and NextJS architectures.",
      score: 94,
      skills: ["ReactJS", "TypeScript", "Tailwind CSS", "Next.js"],
      resumeText: "Saman Phyrum profile...",
      appliedDate: "May 25, 2026",
      targetRole: "Frontend Engineer"
    },
    {
      id: "cand-2",
      fullName: "Sophavy Lim",
      title: "Fullstack JavaScript Dev",
      headline: "Dedicated application builder focusing on clean REST databases and API proxy integrations.",
      score: 86,
      skills: ["NodeJS", "Express", "ReactJS", "PostgreSQL"],
      resumeText: "Sophavy Lim resume details...",
      appliedDate: "May 24, 2026",
      targetRole: "Fullstack Engineer"
    },
    {
      id: "cand-3",
      fullName: "Chantra Ouk",
      title: "Junior Web Developer",
      headline: "Motivated student, quick learner with solid foundation in responsive websites and HTML structure.",
      score: 72,
      skills: ["HTML", "CSS", "JavaScript", "ReactJS"],
      resumeText: "Chantra Ouk resume details...",
      appliedDate: "May 27, 2026",
      targetRole: "Frontend Intern"
    }
  ]);

  // Filter conditions
  const [searchQuery, setSearchQuery] = useState("");
  const [minScore, setMinScore] = useState(70);
  const [selectedSkill, setSelectedSkill] = useState("All");

  // Scheduling states mockup
  const [scheduledInterviews, setScheduledInterviews] = useState([
    { id: 1, name: "Nguon Seyha", role: "Frontend Engineer", time: "May 30, 2:30 PM", status: "confirmed" },
    { id: 2, name: "Sophavy Lim", role: "Fullstack Developer", time: "June 02, 10:00 AM", status: "pending" }
  ]);

  const [scheduleName, setScheduleName] = useState("");
  const [scheduleRole, setScheduleRole] = useState("");
  const [scheduleTime, setScheduleTime] = useState("");

  const handleAddSchedule = (e: React.FormEvent) => {
    e.preventDefault();
    if (!scheduleName.trim() || !scheduleRole.trim()) return;
    setScheduledInterviews((prev) => [
      ...prev,
      {
        id: Date.now(),
        name: scheduleName,
        role: scheduleRole,
        time: scheduleTime || "TBD Tomorrow",
        status: "pending"
      }
    ]);
    setScheduleName("");
    setScheduleRole("");
    setScheduleTime("");
  };

  const handleToggleStatus = (id: number) => {
    setScheduledInterviews((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status: item.status === "confirmed" ? "pending" : "confirmed" } : item
      )
    );
  };

  const handleDeleteSchedule = (id: number) => {
    setScheduledInterviews((prev) => prev.filter((item) => item.id !== id));
  };

  // Filter computation logic
  const filteredCandidates = candidates.filter((cand) => {
    const matchesSearch =
      cand.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      cand.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesScore = cand.score >= minScore;
    const matchesSkill = selectedSkill === "All" || cand.skills.includes(selectedSkill);
    return matchesSearch && matchesScore && matchesSkill;
  });

  return (
    <div id="recruiter-hr-dashboard" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Header section banner */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight sm:text-3xl flex items-center gap-2">
            <Shield className="h-6 w-6 text-indigo-400" />
            <span>{isKhmer ? "ផ្ទាំងបញ្ជាគ្របគ្រង HR" : "HR Recruiter Command Center"}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isKhmer 
              ? "ស្វែងរកបេក្ខជនដែលមានទេពកោសល្យខ្ពស់ ត្រួតពិនិត្យពិន្ទុ CV និងរៀបចំកាលវិភាគពិភាក្សាការងារដោយបញ្ញាសិប្បនិម្មិត។"
              : "Enterprise candidate filtering, smart AI ranking lists, and interactive calendar schedulers."}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column filtering & candidates ranked stack list */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Candidates Filter Toolbox Panel */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-left">
            <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider mb-4">CANDIDATE SEARCH FILTERS</span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-[10px] text-slate-400 uppercase mb-1">{isKhmer ? "ស្វែងរកឈ្មោះ / ជំនាញ" : "Keyword Search"}</label>
                <div className="relative">
                  <input
                    id="rec-search-query"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full rounded bg-slate-950 border border-slate-850 pl-8 pr-2.5 py-1.5 text-xs text-white placeholder-slate-600 focus:outline-none"
                    placeholder="Search Nguon or Sophavy..."
                  />
                  <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-505" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 uppercase mb-1">Min ATS Score ({minScore}%)</label>
                <input
                  id="rec-min-score"
                  type="range"
                  min="50"
                  max="100"
                  value={minScore}
                  onChange={(e) => setMinScore(Number(e.target.value))}
                  className="w-full accent-blue-500 mt-2 cursor-pointer"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 uppercase mb-1">Categorized Competency</label>
                <select
                  id="rec-skill-selector"
                  value={selectedSkill}
                  onChange={(e) => setSelectedSkill(e.target.value)}
                  className="w-full rounded bg-slate-950 border border-slate-850 p-1.5 text-xs text-slate-350 focus:outline-none cursor-pointer"
                >
                  <option value="All">All Technologies</option>
                  <option value="ReactJS">ReactJS</option>
                  <option value="TypeScript">TypeScript</option>
                  <option value="NodeJS">NodeJS</option>
                  <option value="HTML">HTML / CSS</option>
                </select>
              </div>
            </div>
          </div>

          {/* Ranked List panel */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500 uppercase tracking-wider">AI RANKED CANDIDATES ({filteredCandidates.length})</span>
              <span className="text-[10px] font-mono text-indigo-400 font-semibold flex items-center gap-1">
                <Sparkles className="h-3 w-3 inline" /> Sorting: Higher ATS Match index
              </span>
            </div>

            {filteredCandidates.length === 0 ? (
              <div className="rounded-2xl border border-slate-805 bg-slate-900/30 p-12 text-center text-slate-500 text-xs">
                No candidates found matching your criteria. Try sliding down the Min Score target.
              </div>
            ) : (
              <div className="space-y-3.5">
                {filteredCandidates.map((cand, i) => (
                  <div key={cand.id} className="p-5 rounded-2xl border border-slate-805 bg-slate-900/40 hover:border-slate-750 transition text-left flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                    
                    {/* Candidate core */}
                    <div className="space-y-2 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="text-sm font-bold text-white pr-2 border-r border-slate-800">{cand.fullName}</h4>
                        <span className="text-[10px] font-mono text-slate-400">{cand.title}</span>
                      </div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        "{cand.headline}"
                      </p>

                      <div className="flex flex-wrap gap-1 pt-1">
                        {cand.skills.map((sk, idx) => (
                          <span key={idx} className="rounded bg-slate-950 border border-slate-850 px-2 py-0.5 text-[10px] text-slate-400">
                            {sk}
                          </span>
                        ))}
                      </div>

                      <p className="text-[10px] text-slate-500 leading-none pt-2 font-mono">
                        Applied Date: {cand.appliedDate} &bull; Target: {cand.targetRole}
                      </p>
                    </div>

                    {/* Match index circle score feedback */}
                    <div className="flex sm:flex-col items-center justify-between sm:justify-start gap-3 border-t border-slate-850 pt-3 sm:border-0 sm:pt-0 shrink-0 select-none">
                      <div className="text-center">
                        <span className="text-[9px] font-mono text-slate-500 block uppercase">ATS COMPLIANCE</span>
                        <span className="text-xl font-bold text-emerald-400">{cand.score}% Match</span>
                      </div>

                      <button
                        id={`schedule-prefill-${cand.id}`}
                        onClick={() => {
                          setScheduleName(cand.fullName);
                          setScheduleRole(cand.title);
                        }}
                        className="rounded bg-indigo-600 hover:bg-indigo-500 px-3 py-1.5 text-[10px] font-bold text-white shadow cursor-pointer transition-all uppercase shrink-0"
                      >
                        Prefill Schedule
                      </button>
                    </div>

                  </div>
                ))}
              </div>
            )}
          </div>

        </div>

        {/* Right column schedule interviews system */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Scheduling Creator card */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-left">
            <span className="text-[10px] font-mono text-slate-550 block mb-3 uppercase tracking-wider">SCHEDULE RECRUIMENT PANEL</span>

            <form id="scheduler-form" onSubmit={handleAddSchedule} className="space-y-3">
              <div>
                <label className="block text-[10px] text-slate-400 uppercase mb-1">Candidate Name</label>
                <input
                  id="schedule-cand-name"
                  type="text"
                  value={scheduleName}
                  onChange={(e) => setScheduleName(e.target.value)}
                  className="w-full rounded bg-slate-950 border border-slate-850 px-2.5 py-1 text-xs text-white"
                  placeholder="Seyha or Sophavy"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 uppercase mb-1">Target Job Role</label>
                <input
                  id="schedule-cand-role"
                  type="text"
                  value={scheduleRole}
                  onChange={(e) => setScheduleRole(e.target.value)}
                  className="w-full rounded bg-slate-950 border border-slate-850 px-2.5 py-1 text-xs text-white"
                  placeholder="Senior React Developer"
                />
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 uppercase mb-1">Interview Date & Time</label>
                <input
                  id="schedule-cand-time"
                  type="text"
                  value={scheduleTime}
                  onChange={(e) => setScheduleTime(e.target.value)}
                  className="w-full rounded bg-slate-950 border border-slate-850 px-2.5 py-1 text-xs text-white"
                  placeholder="e.g., Friday, 3:00 PM"
                />
              </div>

              <button
                id="schedule-submit-btn"
                type="submit"
                className="w-full rounded bg-indigo-600 hover:bg-indigo-500 p-2 text-xs font-bold text-white shadow transition cursor-pointer"
              >
                Add scheduled interview
              </button>
            </form>
          </div>

          {/* Active scheduled records list */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5 text-left">
            <span className="text-[10px] font-mono text-slate-500 block mb-3 uppercase tracking-wider">ACTIVE SCHEDULES ({scheduledInterviews.length})</span>

            <div className="space-y-2.5">
              {scheduledInterviews.length === 0 ? (
                <div className="text-center py-4 text-slate-655 text-[11px]">No interview times allocated.</div>
              ) : (
                scheduledInterviews.map((item) => (
                  <div key={item.id} className="p-3 bg-slate-950 rounded-lg border border-slate-850 flex flex-col gap-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="text-xs font-bold text-white">{item.name}</p>
                        <p className="text-[10px] text-slate-400 leading-none mt-1">{item.role}</p>
                      </div>

                      <button
                        id={`del-sched-${item.id}`}
                        onClick={() => handleDeleteSchedule(item.id)}
                        className="text-[11px] text-slate-500 hover:text-red-400"
                      >
                        &times;
                      </button>
                    </div>

                    <p className="text-[10px] font-mono text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-855 flex items-center justify-between">
                      <span>🕒 {item.time}</span>
                      <button
                        type="button"
                        id={`toggle-sched-${item.id}`}
                        onClick={() => handleToggleStatus(item.id)}
                        className={`text-[9.5px] font-bold ${item.status === 'confirmed' ? "text-emerald-400" : "text-amber-500"}`}
                      >
                        {item.status === 'confirmed' ? "Confirmed ✓" : "Pending ?"}
                      </button>
                    </p>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
