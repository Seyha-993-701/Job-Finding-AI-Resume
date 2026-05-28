import React, { useState } from "react";
import { Briefcase, User, Sparkles, Languages, Shield, Menu, X, Award, ChevronDown } from "lucide-react";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  lang: "English" | "Khmer";
  setLang: (lang: "English" | "Khmer") => void;
  role: "candidate" | "recruiter";
  setRole: (role: "candidate" | "recruiter") => void;
  score: number;
}

export default function Navbar({
  currentPage,
  setCurrentPage,
  lang,
  setLang,
  role,
  setRole,
  score,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const isKhmer = lang === "Khmer";

  // For mobile of list items drawer (all available choices)
  const navigationItems = [
    { id: "landing", label: isKhmer ? "ទំព័រដើម" : "Home" },
    { id: "builder", label: isKhmer ? "បង្កើត CV" : "AI CV Builder" },
    { id: "dashboard", label: isKhmer ? "អ្នកត្រួតពិនិត្យ" : "Dashboard" },
    { id: "jobs", label: isKhmer ? "ស្វែងរកការងារ" : "Job Match" },
    { id: "interview", label: isKhmer ? "សម្ភាសន៍ AI" : "AI Interview" },
    { id: "recruiter", label: isKhmer ? "ផ្នែកជ្រើសរើស" : "Recruiter Panel" },
    { id: "pricing", label: isKhmer ? "តម្លៃសេវាកម្ម" : "Pricing" },
    { id: "about", label: isKhmer ? "អំពីយើង" : "About" },
    { id: "blog", label: isKhmer ? "អត្ថបទ" : "Blog" },
  ];

  // For desktop primary items
  const primaryItems = [
    { id: "landing", label: isKhmer ? "ទំព័រដើម" : "Home" },
    { id: "builder", label: isKhmer ? "បង្កើត CV" : "AI CV Builder" },
    { id: "dashboard", label: isKhmer ? "អ្នកត្រួតពិនិត្យ" : "Dashboard" },
    { id: "jobs", label: isKhmer ? "ស្វែងរកការងារ" : "Job Match" },
    { id: "interview", label: isKhmer ? "សម្ភាសន៍ AI" : "AI Interview" },
  ];

  // For desktop dropdown menu to keep it extremely clean & tidy
  const dropdownItems = [
    { id: "recruiter", label: isKhmer ? "ផ្នែកជ្រើសរើស" : "Recruiter Panel" },
    { id: "pricing", label: isKhmer ? "តម្លៃសេវាកម្ម" : "Pricing" },
    { id: "about", label: isKhmer ? "អំពីយើង" : "About" },
    { id: "blog", label: isKhmer ? "អត្ថបទ" : "Blog" },
  ];

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-slate-800/80 bg-slate-950/70 backdrop-blur-xl" id="cv-nav-header">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo element */}
          <div className="flex items-center gap-2 cursor-pointer shrink-0" onClick={() => setCurrentPage("landing")}>
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 text-white shadow-lg shadow-blue-500/20 mr-1">
              <Sparkles className="h-5.5 w-5.5 animate-pulse" />
              <div className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-indigo-500 border border-slate-950 text-[9px] font-bold">
                AI
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-bold tracking-tight bg-gradient-to-r from-white via-slate-100 to-blue-400 bg-clip-text text-transparent leading-none">
                CV Match AI
              </span>
              <span className="text-[9px] sm:text-[10px] font-mono tracking-widest text-slate-400 leading-none mt-1">
                {isKhmer ? "ភ្នាក់ងារអាជីពទំនើប" : "FUTURISTIC CAREERS"}
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1.5 list-none">
            {primaryItems.map((item) => {
              const active = currentPage === item.id;
              return (
                <li key={item.id}>
                  <button
                    id={`nav-btn-${item.id}`}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setRole("candidate");
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                      active
                        ? "bg-blue-600/10 text-blue-400 border border-blue-500/20 shadow-inner"
                        : "text-slate-300 hover:text-white hover:bg-slate-900/60"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}

            {/* "More" dropdown element */}
            <li className="relative">
              <button
                id="nav-dropdown-trigger"
                onClick={() => setMoreOpen(!moreOpen)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer flex items-center gap-1 ${
                  dropdownItems.some((di) => di.id === currentPage)
                    ? "bg-blue-600/10 text-blue-400 border border-blue-500/20"
                    : "text-slate-300 hover:text-white hover:bg-slate-900/60"
                }`}
              >
                <span>{isKhmer ? "បន្ថែម" : "More"}</span>
                <ChevronDown className={`h-3 w-3 transition-transform duration-200 ${moreOpen ? "rotate-180" : ""}`} />
              </button>

              {moreOpen && (
                <>
                  <div className="fixed inset-0 z-10 cursor-default" onClick={() => setMoreOpen(false)} />
                  <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-800 bg-slate-950/95 p-1.5 shadow-2xl backdrop-blur-xl z-20 animate-in fade-in slide-in-from-top-1 duration-150">
                    {dropdownItems.map((item) => {
                      const active = currentPage === item.id;
                      const isRecOption = item.id === "recruiter";
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            setCurrentPage(item.id);
                            setMoreOpen(false);
                            if (isRecOption) setRole("recruiter");
                            else setRole("candidate");
                          }}
                          className={`flex w-full items-center px-4 py-2.5 rounded-lg text-[10px] font-bold uppercase tracking-widest text-left transition-all cursor-pointer ${
                            active
                              ? "bg-blue-600/10 text-blue-400 border border-blue-500/10"
                              : "text-slate-400 hover:text-white hover:bg-slate-900"
                          } ${isRecOption && role === "recruiter" ? "font-bold text-indigo-400 animate-pulse" : ""}`}
                        >
                          {item.label}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </li>
          </div>

          {/* Controls Block (Language, Role, and Menu) */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            
            {/* Quick Score indicator on candidate side */}
            {role === "candidate" && currentPage !== "landing" && (
              <div className="hidden md:flex items-center gap-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-400 whitespace-nowrap shrink-0">
                <Award className="h-3.5 w-3.5" />
                <span>Score: {score}%</span>
              </div>
            )}

            {/* Role Switcher Button */}
            <button
              id="role-switcher-btn"
              onClick={() => {
                const newRole = role === "candidate" ? "recruiter" : "candidate";
                setRole(newRole);
                setCurrentPage(newRole === "recruiter" ? "recruiter" : "dashboard");
              }}
              title="Toggle Client/Recruiter View"
              className="hidden md:flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/50 px-2.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-slate-800 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <Shield className={`h-3.5 w-3.5 ${role === "recruiter" ? "text-indigo-400" : "text-blue-400"}`} />
              <span>
                {role === "recruiter"
                  ? (isKhmer ? "ជំនួសការជ្រើសរើស" : "Recruiter HR")
                  : (isKhmer ? "អ្នកស្វែងរកការងារ" : "Candidate Mode")}
              </span>
            </button>

            {/* Language Switcher Button */}
            <button
              id="lang-switcher-btn"
              onClick={() => setLang(lang === "English" ? "Khmer" : "English")}
              className="flex items-center justify-center gap-1.5 shrink-0 rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1.5 text-xs font-bold text-slate-200 hover:text-white hover:border-slate-700 transition whitespace-nowrap cursor-pointer min-w-[54px]"
            >
              <Languages className="h-3.5 w-3.5 text-blue-400" />
              <span>{isKhmer ? "EN" : "ខ្មែរ"}</span>
            </button>

            {/* Contact Page CTA */}
            <button
              id="nav-btn-contact-top"
              onClick={() => setCurrentPage("contact")}
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 px-4 py-1.5 text-xs font-bold text-white shadow-md shadow-blue-600/10 transition cursor-pointer whitespace-nowrap shrink-0"
            >
              {isKhmer ? "ទាក់ទង" : "Hire with AI"}
            </button>

            {/* Mobile Menu Icon Toggle */}
            <button
              id="mobile-menu-trigger"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 text-slate-400 hover:text-white lg:hidden rounded-lg bg-slate-900/50 hover:bg-slate-800 transition"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Drawer Navigation dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-900 bg-slate-950 p-4 absolute top-16 left-0 w-full shadow-2xl animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="space-y-1.5 list-none">
            {navigationItems.map((item) => {
              const active = currentPage === item.id;
              const isRecOption = item.id === "recruiter";
              return (
                <li key={item.id}>
                  <button
                    id={`mobile-nav-${item.id}`}
                    onClick={() => {
                      setCurrentPage(item.id);
                      setMobileMenuOpen(false);
                      if (isRecOption) setRole("recruiter");
                      else if (["builder", "dashboard", "jobs", "interview"].includes(item.id)) setRole("candidate");
                    }}
                    className={`flex w-full items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? "bg-blue-600/10 text-blue-400 border border-blue-500/10"
                        : "text-slate-300 hover:text-white hover:bg-slate-900/50"
                    }`}
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
            <div className="pt-3 border-t border-slate-900 mt-2 flex flex-col gap-2">
              <button
                id="mobile-role-switcher"
                onClick={() => {
                  setRole(role === "candidate" ? "recruiter" : "candidate");
                  setCurrentPage(role === "candidate" ? "recruiter" : "dashboard");
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 justify-center rounded-lg border border-slate-800 bg-slate-900/60 p-2.5 text-xs text-slate-300 hover:text-white transition"
              >
                <Shield className="h-4 w-4 text-blue-400" />
                <span>
                  {role === "recruiter" ? "Switch to Candidate Mode" : "Switch to HR Recruiter Panel"}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
