import React, { useState } from "react";
import { X, Shield, Sparkles, User, Mail, Lock, ArrowRight, CheckCircle2 } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: "English" | "Khmer";
  setRole: (role: "candidate" | "recruiter") => void;
  setCurrentPage: (page: string) => void;
}

export default function AuthModal({
  isOpen,
  onClose,
  lang,
  setRole,
  setCurrentPage,
}: AuthModalProps) {
  if (!isOpen) return null;

  const isKhmer = lang === "Khmer";

  const [activeTab, setActiveTab] = useState<"login" | "register">("login");
  const [selectedProfile, setSelectedProfile] = useState<"candidate" | "recruiter">("candidate");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSuccess(true);
    setTimeout(() => {
      // Simulate login
      setRole(selectedProfile);
      setCurrentPage(selectedProfile === "recruiter" ? "recruiter" : "dashboard");
      setSuccess(false);
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md" id="auth-overlay">
      
      {/* Modal element */}
      <div
        className="relative w-full max-w-md overflow-hidden rounded-3xl border border-slate-800 bg-slate-950/95 shadow-2xl p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200"
        id="auth-modal-container"
      >
        {/* Upper Glow */}
        <div className="absolute top-0 left-0 h-1 bg-gradient-to-r from-blue-500 via-indigo-550 to-emerald-500 w-full" />
        
        {/* Close Button Trigger */}
        <button
          id="close-auth-modal"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:bg-slate-900 hover:text-white transition cursor-pointer"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {success ? (
          /* Transitioning State */
          <div className="text-center py-10 space-y-4">
            <div className="h-12 w-12 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto animate-bounce">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <h3 className="text-lg font-bold text-white">{isKhmer ? "ចូលគណនីជោគជ័យ!" : "Authentication Verified!"}</h3>
            <p className="text-xs text-slate-400">
              {isKhmer 
                ? "កំពុងរៀបចំ និងឡូដផ្ទាំងបញ្ជាផ្ទាល់ខ្លួនរបស់អ្នក..."
                : "Synchronizing workspace context matrices. Please wait..."}
            </p>
          </div>
        ) : (
          /* Normal Tab Forms */
          <div className="space-y-6">
            
            {/* Logo display header */}
            <div className="text-center">
              <div className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-xl shadow-blue-600/10 mb-2">
                <Sparkles className="h-5 w-5 animate-pulse" />
              </div>
              <h2 className="text-lg font-extrabold text-white">
                {activeTab === "login" 
                  ? (isKhmer ? "ស្វាគមន៍មកកាន់ CV Match AI" : "Access Career Workspace") 
                  : (isKhmer ? "ចុះឈ្មោះបង្កើតគណនីគំរូ" : "Initialize New Account")}
              </h2>
              <p className="text-[11px] text-slate-400 mt-1">
                {isKhmer 
                  ? "សាកល្បងចូលប្រើប្រាស់ដើម្បីដំឡើងពិន្ទុ CV & ស្វែងរកការងារ" 
                  : "Seamless entry to cloud CV development platforms."}
              </p>
            </div>

            {/* Selector Candidate vs Recruiter Role Button */}
            <div className="grid grid-cols-2 bg-slate-900/60 p-1 rounded-xl border border-slate-800">
              <button
                id="role-select-cand"
                type="button"
                onClick={() => setSelectedProfile("candidate")}
                className={`py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  selectedProfile === "candidate"
                    ? "bg-slate-800 text-blue-400 border border-slate-700/60"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <User className="h-3.5 w-3.5" />
                <span>{isKhmer ? "បេក្ខជន" : "Candidate"}</span>
              </button>
              <button
                id="role-select-rec"
                type="button"
                onClick={() => setSelectedProfile("recruiter")}
                className={`py-1.5 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  selectedProfile === "recruiter"
                    ? "bg-slate-800 text-indigo-400 border border-slate-750/60"
                    : "text-slate-400 hover:text-white"
                }`}
              >
                <Shield className="h-3.5 w-3.5" />
                <span>{isKhmer ? "អ្នកជ្រើសរើស" : "Recruiter HR"}</span>
              </button>
            </div>

            {/* Input fields form */}
            <form id="auth-actual-form" onSubmit={handleSubmit} className="space-y-4">
              {activeTab === "register" && (
                <div>
                  <label className="block text-[10px] text-slate-400 uppercase mb-1">{isKhmer ? "ឈ្មោះពេញ" : "Full Name"}</label>
                  <div className="relative">
                    <input
                      id="auth-reg-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white pl-8 focus:outline-none"
                      placeholder="e.g. Seyha Nguon"
                    />
                    <User className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-600" />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-[10px] text-slate-400 uppercase mb-1">{isKhmer ? "អាសយដ្ឋានអ៊ីមែល" : "Email Address"}</label>
                <div className="relative">
                  <input
                    id="auth-email-input"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white pl-8 focus:outline-none"
                    placeholder="email@example.com"
                  />
                  <Mail className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-600" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] text-slate-400 uppercase mb-1">{isKhmer ? "លេខសម្ងាត់" : "Password Security"}</label>
                <div className="relative">
                  <input
                    id="auth-pass-input"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white pl-8 focus:outline-none"
                    placeholder="••••••••"
                  />
                  <Lock className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-600" />
                </div>
              </div>

              <button
                id="auth-submit-btn"
                type="submit"
                className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 p-3 text-xs font-bold text-white shadow-lg cursor-pointer transition"
              >
                <span>{activeTab === "login" ? (isKhmer ? "ចូលប្រើប្រាស់" : "Authorize Space Code") : (isKhmer ? "ចុះឈ្មោះ" : "Register Account")}</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </form>

            {/* Quick footer tab switch links */}
            <div className="text-center pt-2 text-[11px] text-slate-405 border-t border-slate-900/60">
              {activeTab === "login" ? (
                <span>
                  {isKhmer ? "មិនទាន់មានគណនីមែនទេ?" : "New to CV Match AI?"}{" "}
                  <button
                    id="nav-to-register"
                    onClick={() => setActiveTab("register")}
                    className="text-blue-400 font-bold hover:underline cursor-pointer"
                  >
                    {isKhmer ? "ចុះឈ្មោះទីនេះ" : "Enroll now"}
                  </button>
                </span>
              ) : (
                <span>
                  {isKhmer ? "មានគណនីរួចហើយមែនទេ?" : "Already possess credential?"}{" "}
                  <button
                    id="nav-to-login"
                    onClick={() => setActiveTab("login")}
                    className="text-blue-400 font-bold hover:underline cursor-pointer"
                  >
                    {isKhmer ? "ចូលគណនីវិញ" : "Sign in"}
                  </button>
                </span>
              )}
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
