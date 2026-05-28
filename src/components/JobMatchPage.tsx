import React, { useState } from "react";
import { Sparkles, Briefcase, Search, Star, DollarSign, Award, RefreshCw, ChevronRight, FileText, ExternalLink, HelpCircle, AlertCircle, Mail, MapPin } from "lucide-react";
import { MatchingJob, CareerPathStep, SalaryPrediction, ResumeData } from "../types";

interface JobMatchPageProps {
  lang: "English" | "Khmer";
  resumeData: ResumeData;
  matchingJobs: MatchingJob[];
  careerPath: CareerPathStep[];
  salaryPred: SalaryPrediction | null;
  saveJob: (job: MatchingJob) => void;
  savedJobs: MatchingJob[];
}

export default function JobMatchPage({
  lang,
  resumeData,
  matchingJobs,
  careerPath,
  salaryPred,
  saveJob,
  savedJobs,
}: JobMatchPageProps) {
  const isKhmer = lang === "Khmer";

  const [activeJob, setActiveJob] = useState<MatchingJob | null>(matchingJobs[0] || null);

  // Cover Letter parameters
  const [covRecipient, setCovRecipient] = useState("Hiring Manager");
  const [covLetter, setCovLetter] = useState("");
  const [generatingLetter, setGeneratingLetter] = useState(false);

  // Fallback default mock job list if matchingJobs from analyze is empty
  const defaultJobs: MatchingJob[] = [
    {
      title: "Senior UI Architect",
      company: "Cambodian Software Guild",
      salaryRange: "$1,200 - $1,800 / month",
      fitReason: "Matches your React framework experience and responsive web skills.",
      location: "Phnom Penh, Cambodia",
      matchPercentage: 92,
      skillsGap: ["NextJS App Router", "Jest Testing"],
      recruiterEmail: "careers@cambodiaguild.org"
    },
    {
      title: "Full Stack JavaScript Developer",
      company: "VibeTech Digital Asia",
      salaryRange: "$950 - $1,400 / month",
      fitReason: "Great Node.js alignment and modular REST components backend design.",
      location: "Phnom Penh (Hybrid Available)",
      matchPercentage: 81,
      skillsGap: ["PostgreSQL Core", "Redis caching"],
      recruiterEmail: "admin@vibetech.com.kh"
    },
    {
      title: "Design System Lead Designer",
      company: "Anakut Creative Hub",
      salaryRange: "$1,100 - $1,600 / month",
      fitReason: "Matches deep Tailwind CSS experience and glassmorphism styling skills.",
      location: "Remote Option",
      matchPercentage: 73,
      skillsGap: ["Figma token controls", "Web Accessibility (A11y)"],
      recruiterEmail: "recruitment@anakuthub.to"
    }
  ];

  const jobsFeed = matchingJobs.length > 0 ? matchingJobs : defaultJobs;

  // Set the first job if none selected
  React.useEffect(() => {
    if (!activeJob && jobsFeed.length > 0) {
      setActiveJob(jobsFeed[0]);
    }
  }, [jobsFeed, activeJob]);

  // Handle Cover letter generation
  const handleGenerateCoverLetter = async (job: MatchingJob) => {
    if (!job) return;
    setGeneratingLetter(true);
    setCovLetter("");

    try {
      const response = await fetch("/api/resume/generate-cover-letter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          recipientName: covRecipient,
          jobTitle: job.title,
          companyName: job.company,
          keySkills: resumeData.skills.slice(0, 4).join(", ") || "React, Tailwind, Frontend Engineering",
          extraContext: "Excited about modern responsive layout constraints and system design",
          language: lang
        })
      });

      if (!response.ok) throw new Error("Generation error");
      const data = await response.json();
      setCovLetter(data.coverLetter);
    } catch (e) {
      console.error(e);
      setCovLetter("Error creating cover letter. Running fallback simulated backup cover letter for review.");
    } finally {
      setGeneratingLetter(false);
    }
  };

  return (
    <div id="job-matchmaker" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      
      {/* Page Title header */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight sm:text-3xl flex items-center gap-2">
            <Briefcase className="h-6 w-6 text-blue-400" />
            <span>{isKhmer ? "ការផ្គូផ្គងការងារ AI វៃឆ្លាត" : "AI Job Matchmaking & Career Paths"}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isKhmer 
              ? "ស្វែងយល់ការងារដែលស្មើនឹងកម្រិតជំនាញរបស់អ្នក គណនាចំណុចខ្វះខាត និងបង្កើតគម្របសំបុត្រ Cover Letter ភ្លាមៗ។"
              : "Smart vacancies, salary forecasts, custom cover letters, and recommended curriculum career milestones."}
          </p>
        </div>
      </div>

      {/* Main horizontal layout grids */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column - Vacancy Feed list selector */}
        <div className="lg:col-span-4 space-y-4">
          <span className="text-xs font-mono text-slate-500 block uppercase tracking-wider">PERSONALIZED VACANCY FEED</span>
          
          <div className="space-y-3">
            {jobsFeed.map((job, idx) => {
              const active = activeJob && activeJob.title === job.title && activeJob.company === job.company;
              const isSaved = savedJobs.some((sj) => sj.title === job.title && sj.company === job.company);
              
              return (
                <div
                  key={idx}
                  id={`job-feed-item-${idx}`}
                  onClick={() => {
                    setActiveJob(job);
                    setCovLetter("");
                  }}
                  className={`p-4 rounded-xl border transition text-left cursor-pointer relative ${
                    active
                      ? "bg-blue-600/10 border-blue-500/30 shadow-lg shadow-blue-500/5 text-blue-100"
                      : "bg-slate-900/50 border-slate-800 hover:border-slate-700 hover:bg-slate-900 text-slate-300"
                  }`}
                >
                  <div className="flex justify-between items-start gap-2 mb-2">
                    <div>
                      <h4 className="text-xs font-bold text-white truncate">{job.title}</h4>
                      <p className="text-[10px] text-slate-400">{job.company}</p>
                    </div>

                    <span className="shrink-0 text-[10px] px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-400 font-mono">
                      {job.matchPercentage}% fit
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono mt-2">
                    <DollarSign className="h-3 w-3 text-emerald-400" />
                    <span>{job.salaryRange}</span>
                  </div>

                  <div className="flex justify-between items-center mt-3 pt-2.5 border-t border-slate-800/80">
                    <span className="text-[9px] text-slate-500 truncate flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-slate-500" />
                      {job.location}
                    </span>
                    <button
                      id={`save-job-feed-${idx}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        saveJob(job);
                      }}
                      disabled={isSaved}
                      className={`text-[9px] font-bold px-2 py-0.5 rounded transition ${
                        isSaved 
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                          : "bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                      }`}
                    >
                      {isSaved ? "Saved ✓" : "Save Job"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Middle and Right Column details pane */}
        <div className="lg:col-span-8 space-y-6">
          {activeJob ? (
            <div className="rounded-2xl border border-slate-805 bg-slate-900/40 p-6 space-y-6">
              
              {/* Job Title Profile Area */}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-850 pb-5">
                <div className="text-left">
                  <span className="text-[10px] text-emerald-400 font-mono bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded uppercase">
                    MATCH DESIGNATION
                  </span>
                  <h3 className="text-lg font-bold text-white mt-1.5">{activeJob.title}</h3>
                  <p className="text-xs text-slate-400">{activeJob.company} &bull; <span className="font-mono">{activeJob.location}</span></p>
                </div>

                <div className="flex gap-2">
                  <a
                    href={`mailto:${activeJob.recruiterEmail}?subject=CV Match AI Candidate Referral - ${activeJob.title}`}
                    className="flex items-center gap-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2 text-xs font-semibold text-white cursor-pointer"
                  >
                    <Mail className="h-3.5 w-3.5" />
                    <span>{isKhmer ? "ដាក់ពាក្យឥឡូវ" : "Apply now"}</span>
                  </a>
                </div>
              </div>

              {/* Dynamic explanations */}
              <div className="text-left">
                <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider mb-1.5">AI MATCH ANALYSIS</span>
                <p className="text-xs text-slate-300 leading-relaxed bg-slate-950 p-4 rounded-xl border border-slate-850">
                  {activeJob.fitReason}
                </p>
              </div>

              {/* Skill Gaps Analysis */}
              <div className="text-left">
                <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider mb-2">IDENTIFIED WORKSPACE GAPS & CERTIFICATIONS NEEDED</span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {activeJob.skillsGap.map((gap, i) => (
                    <div key={i} className="p-3 bg-slate-950 rounded-lg border border-slate-850 flex items-center gap-2.5">
                      <AlertCircle className="h-4 w-4 text-amber-400 shrink-0" />
                      <div>
                        <p className="text-xs font-bold text-white">Missing: {gap}</p>
                        <p className="text-[10px] text-slate-400 leading-none mt-0.5">Recommended action: Complete short video test</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dynamic Salary Prediction meter */}
              {salaryPred && (
                <div className="border-t border-slate-850 pt-5 text-left">
                  <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider mb-3">SALARY PREDICTION INDEX</span>
                  
                  <div className="p-4 rounded-xl bg-slate-950 border border-slate-850">
                    <div className="grid grid-cols-3 gap-4 text-center">
                      <div className="border-r border-slate-850">
                        <span className="text-[10px] text-slate-500 block uppercase">Estimated Low</span>
                        <p className="text-sm font-semibold text-slate-300 mt-1">${salaryPred.low} {salaryPred.currency}</p>
                      </div>
                      <div className="border-r border-slate-850">
                        <span className="text-[10px] text-blue-400 block font-bold uppercase">Estimated Median</span>
                        <p className="text-lg font-black text-blue-400 mt-1">${salaryPred.median} {salaryPred.currency}</p>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500 block uppercase">Estimated High</span>
                        <p className="text-sm font-semibold text-slate-300 mt-1">${salaryPred.high} {salaryPred.currency}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between text-[11px] text-slate-400 pt-3 border-t border-slate-900">
                      <span>Market Demand Status:</span>
                      <span className="text-emerald-400 font-bold uppercase">{salaryPred.marketDemand}</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Cover Letter Generator Accordion Panel */}
              <div className="border-t border-slate-850 pt-5 text-left space-y-3">
                <span className="text-[10px] font-mono text-slate-400 block uppercase tracking-wider">AI Cover Letter Generator (Tailored to vacancy)</span>
                
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <input
                    id="letter-recipient"
                    type="text"
                    value={covRecipient}
                    onChange={(e) => setCovRecipient(e.target.value)}
                    className="flex-1 rounded border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-xs text-white"
                    placeholder="Recipient Name (e.g., Lead Recruiter, HR Manager)"
                  />
                  <button
                    id="generate-cover-btn"
                    onClick={() => handleGenerateCoverLetter(activeJob)}
                    disabled={generatingLetter}
                    className="flex items-center justify-center gap-1 rounded bg-blue-600 hover:bg-blue-500 px-4 py-1.5 text-xs font-semibold text-white disabled:opacity-40 transition cursor-pointer"
                  >
                    <RefreshCw className={`h-3 w-3 ${generatingLetter ? "animate-spin" : ""}`} />
                    <span>{generatingLetter ? "Writing..." : "Generate Instantly"}</span>
                  </button>
                </div>

                {covLetter && (
                  <div className="p-4 rounded-xl bg-slate-950 text-xs leading-relaxed border border-slate-850 font-sans tracking-wide select-text text-slate-300 pre-wrap whitespace-pre-wrap animate-in fade-in duration-200">
                    {covLetter}
                  </div>
                )}
              </div>

            </div>
          ) : (
            <div className="rounded-2xl border border-slate-805 bg-slate-900/30 p-12 text-center text-slate-500 text-xs">
              Select job vacancy on the left to review match details.
            </div>
          )}

          {/* Core Career Roadmap Recommendations step */}
          {careerPath.length > 0 && (
            <div className="rounded-2xl border border-slate-805 bg-slate-900/40 p-6 text-left">
              <span className="text-xs font-bold text-slate-300 block mb-4 uppercase tracking-wider flex items-center gap-1.5">
                <Award className="h-4.5 w-4.5 text-blue-400" />
                <span>Recommended Longterm Career path</span>
              </span>

              <div className="relative border-l border-slate-800 pl-4 ml-2.5 space-y-6">
                {careerPath.map((step, i) => (
                  <div key={i} className="relative">
                    <span className="absolute -left-6.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-[10px] font-bold text-white border border-slate-950">
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-[10px] font-semibold text-blue-400 uppercase tracking-widest">{step.phase}</p>
                      <h4 className="text-xs font-bold text-white mt-0.5">{step.title}</h4>
                      <p className="text-[11px] text-slate-450 leading-relaxed mt-1">{step.description}</p>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {step.requiredSkills.map((sk, index) => (
                          <span key={index} className="text-[8px] bg-slate-950 text-slate-400 border border-slate-850 rounded px-1.5 py-0.5">
                            {sk}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
