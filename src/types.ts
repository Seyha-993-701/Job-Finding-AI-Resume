export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  dateRange: string;
  description: string;
}

export interface Education {
  id: string;
  school: string;
  degree: string;
  year: string;
}

export interface ResumeData {
  fullName: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  skills: string[];
  experience: WorkExperience[];
  education: Education[];
  language: "English" | "Khmer";
  photoUrl?: string;
}

export interface GrammarCorrection {
  original: string;
  suggested: string;
  reason: string;
  type: string;
}

export interface MatchingJob {
  title: string;
  company: string;
  salaryRange: string;
  fitReason: string;
  location: string;
  matchPercentage: number;
  skillsGap: string[];
  recruiterEmail: string;
}

export interface CareerPathStep {
  phase: string;
  title: string;
  description: string;
  requiredSkills: string[];
}

export interface SalaryPrediction {
  low: number;
  high: number;
  median: number;
  currency: string;
  marketDemand: string;
}

export interface ATSAnalysisResult {
  atsScore: number;
  grammarCorrections: GrammarCorrection[];
  summarySuggestions: string;
  matchingJobs: MatchingJob[];
  careerPathRecommendations: CareerPathStep[];
  salaryPrediction: SalaryPrediction;
  keywordsToInclude: string[];
  oneClickSummary: string;
}

export interface InterviewQuestion {
  id: string;
  category: string;
  question: string;
}

export interface JobApplication {
  id: string;
  title: string;
  company: string;
  status: "applied" | "reviewing" | "interviewing" | "offered" | "rejected";
  date: string;
  salary: string;
}

export interface CandidateProfile {
  id: string;
  fullName: string;
  title: string;
  headline: string;
  score: number;
  skills: string[];
  resumeText: string;
  appliedDate: string;
  targetRole: string;
}
