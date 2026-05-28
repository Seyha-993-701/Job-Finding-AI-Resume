import React from "react";
import { Mail, Phone, MapPin, User } from "lucide-react";
import { ResumeData } from "../types";

export interface CVDocumentSheetProps {
  resumeData: ResumeData;
  activeTemplate: "classic" | "modern" | "slate";
  lang: "English" | "Khmer";
  accentColor: "default" | "blue" | "emerald" | "indigo" | "rose" | "violet" | "amber";
  fontFamily: "sans" | "display" | "mono";
  sheetId?: string;
  className?: string;
  showGuidelines?: boolean;
}

export default function CVDocumentSheet({
  resumeData,
  activeTemplate,
  lang,
  accentColor,
  fontFamily,
  sheetId = "physical-cv-sheet",
  className = "",
  showGuidelines = false,
}: CVDocumentSheetProps) {
  const isKhmer = lang === "Khmer";

  const getSelectedFontClass = () => {
    if (fontFamily === "mono") return "font-mono";
    if (fontFamily === "display") return "font-display";
    return "font-sans";
  };

  const getClassicAccentBg = () => {
    if (accentColor === "default") return "bg-[#1e40af]";
    if (accentColor === "blue") return "bg-blue-700";
    if (accentColor === "emerald") return "bg-emerald-700";
    if (accentColor === "indigo") return "bg-indigo-700";
    if (accentColor === "rose") return "bg-rose-700";
    if (accentColor === "violet") return "bg-violet-700";
    if (accentColor === "amber") return "bg-amber-600";
    return "bg-[#1e40af]";
  };

  const getClassicHeaderTextColor = () => {
    if (accentColor === "default") return "text-[#1a365d]";
    if (accentColor === "blue") return "text-blue-900";
    if (accentColor === "emerald") return "text-emerald-950";
    if (accentColor === "indigo") return "text-indigo-950";
    if (accentColor === "rose") return "text-rose-900";
    if (accentColor === "violet") return "text-violet-900";
    if (accentColor === "amber") return "text-amber-900";
    return "text-[#1a365d]";
  };

  const getModernColors = () => {
    const colors = {
      default: { text: "text-teal-600", border: "border-teal-500", bg: "bg-teal-500" },
      blue: { text: "text-blue-600", border: "border-blue-500", bg: "bg-blue-500" },
      emerald: { text: "text-emerald-700", border: "border-emerald-600", bg: "bg-emerald-600" },
      indigo: { text: "text-indigo-600", border: "border-indigo-550", bg: "bg-indigo-550" },
      rose: { text: "text-rose-600", border: "border-rose-500", bg: "bg-rose-500" },
      violet: { text: "text-violet-600", border: "border-violet-500", bg: "bg-violet-500" },
      amber: { text: "text-amber-600", border: "border-amber-500", bg: "bg-amber-500" }
    };
    return colors[accentColor] || colors.default;
  };

  const getSlateColors = () => {
    const colors = {
      default: { text: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20", bullet: "bg-violet-500", borderHover: "hover:border-violet-500/30" },
      blue: { text: "text-blue-400", bg: "bg-blue-500/10", border: "border-blue-500/20", bullet: "bg-blue-500", borderHover: "hover:border-blue-500/30" },
      emerald: { text: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20", bullet: "bg-emerald-500", borderHover: "hover:border-emerald-500/30" },
      indigo: { text: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20", bullet: "bg-indigo-500", borderHover: "hover:border-indigo-500/30" },
      rose: { text: "text-rose-400", bg: "bg-rose-500/10", border: "border-rose-500/20", bullet: "bg-rose-500", borderHover: "hover:border-rose-500/30" },
      violet: { text: "text-violet-400", bg: "bg-violet-500/10", border: "border-violet-500/20", bullet: "bg-violet-500", borderHover: "hover:border-violet-500/30" },
      amber: { text: "text-amber-450", bg: "bg-amber-500/10", border: "border-amber-500/20", bullet: "bg-amber-500", borderHover: "hover:border-amber-500/35" }
    };
    return colors[accentColor === "default" ? "violet" : accentColor] || colors.violet;
  };

  const labels = {
    contact: isKhmer ? "ព័ត៌មានទំនាក់ទំនង" : "CONTACT INFO",
    summary: isKhmer ? "សេចក្តីសង្ខេបអំពីអាជីព" : "ABOUT ME / SUMMARY",
    experience: isKhmer ? "បទពិសោធន៍វិជ្ជាជីវៈ" : "WORK EXPERIENCE",
    education: isKhmer ? "ប្រវត្តិសិក្សា និង សញ្ញាបត្រ" : "EDUCATION & CREDENTIALS",
    skills: isKhmer ? "ជំនាញបច្ទេកទេស" : "KEY SKILLS",
    languages: isKhmer ? "ភាសាបរទេស" : "LANGUAGES",
    characteristics: isKhmer ? "បុគ្គលិកលក្ខណៈ" : "CHARACTERISTICS",
    appliedFor: isKhmer ? "តួនាទីស្នើសុំ" : "APPLYING FOR"
  };

  const initials = resumeData.fullName
    ? resumeData.fullName
        .split(" ")
        .map(n => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "CV";

  const fontClass = getSelectedFontClass();

  // Guidelines style
  const guidelinesOverlay = showGuidelines ? (
    <div className="absolute inset-0 pointer-events-none z-50 border-[15mm] border-blue-500/5 select-none touch-none">
      {/* Printable safe margins guideline */}
      <div className="w-full h-full border border-dashed border-blue-500/35 relative">
        <span className="absolute top-2 left-2 text-[8px] font-mono font-semibold text-blue-500/60 bg-blue-50 px-1 py-0.2 rounded-xs border border-blue-200/40">Margin: 15mm</span>
        
        {/* Dynamic Center Vertical Grid Line */}
        <div className="absolute left-1/2 top-0 bottom-0 border-l border-dotted border-rose-500/25" />
        {/* Dynamic Horizontal Thirds Grid Lines */}
        <div className="absolute left-0 right-0 top-1/3 border-t border-dotted border-rose-500/25" />
        <div className="absolute left-0 right-0 top-2/3 border-t border-dotted border-rose-500/25" />
      </div>
    </div>
  ) : null;

  if (activeTemplate === "classic") {
    /* ----------------- CLASSIC CLEAN TEMPLATE ----------------- */
    return (
      <div
        id={sheetId}
        className={`w-full md:w-[210mm] md:min-w-[210mm] md:max-w-[210mm] md:h-[297mm] md:min-h-[297mm] md:max-h-[297mm] mx-auto bg-white text-slate-900 shadow-2xl overflow-hidden transition-all duration-300 p-0 text-left border border-slate-200/80 shrink-0 relative ${fontClass} ${className}`}
      >
        {guidelinesOverlay}
        <div className="grid grid-cols-1 md:grid-cols-12 h-full md:min-h-full">
          {/* Left Sidebar Frame */}
          <div className="md:col-span-4 bg-[#eef2f6] border-r border-slate-200 p-5 sm:p-6 flex flex-col gap-6 select-none h-full overflow-hidden">
            <div className="flex flex-col items-center text-center">
              {resumeData.photoUrl ? (
                <div className="relative mb-1 shrink-0 border border-slate-300 bg-white shadow p-1 overflow-hidden" style={{ width: "4.3cm", height: "5.5cm" }}>
                  <img src={resumeData.photoUrl} alt={resumeData.fullName || "User"} referrerPolicy="no-referrer" className="w-full h-full object-cover block" />
                </div>
              ) : (
                <div className="border border-slate-300 bg-slate-200 flex flex-col items-center justify-center text-slate-500 mb-1 shadow-inner rounded-sm" style={{ width: "4.3cm", height: "5.5cm" }}>
                  <span className="text-2xl font-black">{initials}</span>
                  <span className="text-[9px] mt-1 font-mono tracking-widest opacity-65">PORTRAIT</span>
                </div>
              )}
            </div>

            {resumeData.summary && (
              <div>
                <div className={`${getClassicAccentBg()} px-3 py-1.5 font-bold text-white text-[10px] sm:text-[11px] uppercase tracking-wider mb-2 font-display rounded-sm`}>
                  <span>{isKhmer ? "អំពីខ្ញុំ" : "About Me"}</span>
                </div>
                <p className="text-[10px] text-slate-700 leading-relaxed text-left font-sans font-medium" style={{ whiteSpace: "pre-line" }}>
                  {resumeData.summary}
                </p>
              </div>
            )}

            <div>
              <div className={`${getClassicAccentBg()} px-3 py-1.5 font-bold text-white text-[10px] sm:text-[11px] uppercase tracking-wider mb-2 font-display rounded-sm`}>
                <span>{isKhmer ? "ព័ត៌មានទំនាក់ទំនង" : "Contact"}</span>
              </div>
              <div className="space-y-2.5 text-[10px] text-slate-700 font-sans font-medium">
                {resumeData.phone && (
                  <div className="flex flex-col gap-0.5">
                    <span className="font-bold text-slate-500 uppercase text-[8px] tracking-wide">{isKhmer ? "ទូរស័ព្ទ" : "Phone"}</span>
                    <span className="font-semibold text-slate-700">{resumeData.phone}</span>
                  </div>
                )}
                {resumeData.email && (
                  <div className="flex flex-col gap-0.5 overflow-hidden">
                    <span className="font-bold text-slate-500 uppercase text-[8px] tracking-wide">{isKhmer ? "អ៊ីមែល" : "Email"}</span>
                    <span className="font-semibold text-slate-705 break-all">{resumeData.email}</span>
                  </div>
                )}
                {resumeData.location && (
                  <div className="flex flex-col gap-0.5">
                    <span className="font-bold text-slate-500 uppercase text-[8px] tracking-wide">{isKhmer ? "អាសយដ្ឋាន" : "Address"}</span>
                    <span className="font-semibold text-slate-705 leading-tight">{resumeData.location}</span>
                  </div>
                )}
              </div>
            </div>

            <div>
              <div className={`${getClassicAccentBg()} px-3 py-1.5 font-bold text-white text-[10px] sm:text-[11px] uppercase tracking-wider mb-2 font-display rounded-sm`}>
                <span>{isKhmer ? "ភាសា" : "Languages"}</span>
              </div>
              <ul className="list-disc pl-4 text-[10.5px] text-slate-700 space-y-1 font-semibold leading-normal">
                <li>{isKhmer ? "ភាសាជាតិ (ភាសាខ្មែរ) - ១០០%" : "Khmer - Native"}</li>
                <li>{isKhmer ? "ភាសាអង់គ្លេសកម្រិតមធ្យម - ៨៥%" : "English - Professional"}</li>
              </ul>
            </div>
          </div>

          {/* Right main column (classic) */}
          <div className="md:col-span-8 p-6 sm:p-8 flex flex-col justify-start gap-5 bg-white h-full overflow-hidden select-none text-left">
            <div className="pb-2 text-left">
              <h1 className={`text-3xl sm:text-4xl font-extrabold tracking-normal uppercase font-display leading-none ${getClassicHeaderTextColor()}`}>
                {resumeData.fullName || "Your Full Name"}
              </h1>
              <p className="text-xs sm:text-sm font-bold text-slate-800 mt-2 uppercase tracking-tight">
                {isKhmer ? "ដាក់ពាក្យស្នើសុំ : " : "Applying For: "}{resumeData.title || "IT Specialist"}
              </p>
            </div>

            {resumeData.education && resumeData.education.length > 0 && (
              <div>
                <h3 className="text-xs sm:text-sm font-extrabold text-[#1a365d] border-b border-slate-700 pb-1 uppercase tracking-wide flex items-center gap-1.5 font-display mb-2.5">
                  <span>🎓</span> {isKhmer ? "ប្រវត្តិការសិក្សា" : "Education"}
                </h3>
                <div className="relative pl-5 border-l-2 border-slate-700 space-y-3">
                  {resumeData.education.map(edu => (
                    <div key={edu.id} className="relative">
                      <div className="absolute -left-[26px] top-1 w-2 h-2 rounded-full bg-[#1a365d]" />
                      <h4 className="font-bold text-[11px] sm:text-xs text-slate-800 font-display">{edu.school || "School"}</h4>
                      <div className="flex justify-between text-[10px] text-slate-600 font-medium font-sans mt-0.5">
                        <span>{edu.degree || "Degree Detail"}</span>
                        <span className="font-semibold text-slate-500 font-mono shrink-0">{edu.year}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {resumeData.experience && resumeData.experience.length > 0 && (
              <div>
                <h3 className="text-xs sm:text-sm font-extrabold text-[#1a365d] border-b border-slate-700 pb-1 uppercase tracking-wide flex items-center gap-1.5 font-display mb-2.5">
                  <span>💼</span> {isKhmer ? "បទពិសោធន៍ការងារ" : "Work Chronicle"}
                </h3>
                <div className="relative pl-5 border-l-2 border-slate-700 space-y-3">
                  {resumeData.experience.map(exp => (
                    <div key={exp.id} className="relative">
                      <div className="absolute -left-[26px] top-1 w-2 h-2 rounded-full bg-[#1a365d]" />
                      <h4 className="font-bold text-[11px] sm:text-xs text-slate-800 font-display">{exp.position}</h4>
                      <div className="flex justify-between text-[10px] text-slate-650 font-medium font-sans mt-0.5">
                        <span className="text-[10px] font-bold text-slate-500">{exp.company}</span>
                        <span className="font-semibold text-slate-500 font-mono shrink-0">{exp.dateRange}</span>
                      </div>
                      <p className="text-[10px] text-slate-600 leading-normal mt-1 leading-relaxed whitespace-pre-line">{exp.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div>
              <h3 className="text-xs sm:text-sm font-extrabold text-[#1a365d] border-b border-slate-700 pb-1 uppercase tracking-wide flex items-center gap-1.5 font-display mb-2.5">
                <span>💻</span> {isKhmer ? "ជំនាញកុំព្យូទ័រ និងបច្ចេកទេស" : "Technical Skills"}
              </h3>
              <div className="relative pl-5 border-l-2 border-slate-700">
                <div className="absolute -left-[26px] top-1 w-2 h-2 rounded-full bg-[#1a365d]" />
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-0.5 pl-1 text-[10px] text-slate-700 font-medium whitespace-nowrap">
                  {resumeData.skills && resumeData.skills.length > 0 ? (
                    resumeData.skills.map((sk, skIdx) => <li key={skIdx}>• {sk}</li>)
                  ) : (
                    <>
                      <li>• React UI Component Architecture</li>
                      <li>• TypeScript & Dynamic State Structures</li>
                      <li>• Tailwind CSS Styling Precision</li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  } else if (activeTemplate === "modern") {
    /* ----------------- MODERN TECH MINIMAL TEMPLATE ----------------- */
    const modernTheme = getModernColors();
    return (
      <div
        id={sheetId}
        className={`w-full md:w-[210mm] md:min-w-[210mm] md:max-w-[210mm] md:h-[297mm] md:min-h-[297mm] md:max-h-[297mm] mx-auto bg-slate-50 text-slate-800 shadow-2xl overflow-hidden transition-all duration-300 p-6 sm:p-8 text-left border border-slate-200/90 shrink-0 relative ${fontClass} ${className}`}
      >
        {guidelinesOverlay}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-5 pb-5 border-b border-slate-200 mb-5">
          <div className="flex flex-row items-center gap-4 text-left">
            {resumeData.photoUrl ? (
              <div className="p-1 bg-slate-100 rounded-2xl border border-slate-250 shrink-0 select-none">
                <div className="relative shrink-0 border border-slate-300 bg-white shadow-md p-1 overflow-hidden rounded-xl" style={{ width: "3.6cm", height: "4.6cm" }}>
                  <img src={resumeData.photoUrl} alt={resumeData.fullName || "User"} referrerPolicy="no-referrer" className="w-full h-full object-cover block rounded-lg" />
                </div>
              </div>
            ) : (
              <div className="p-1 bg-slate-100 rounded-2xl border border-slate-250 shrink-0 select-none">
                <div className="border border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-slate-400 shadow-inner rounded-xl shrink-0" style={{ width: "3.6cm", height: "4.6cm" }}>
                  <User className="h-8 w-8 text-slate-300 mb-1" />
                  <span className="text-xs font-semibold tracking-wider text-slate-400">{initials}</span>
                </div>
              </div>
            )}
            <div className="flex flex-col justify-center min-w-[0]">
              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-[1.1] font-display uppercase">
                {resumeData.fullName || "Your Full Name"}
              </h1>
              <p className={`text-xs font-bold ${modernTheme.text} mt-2.5 tracking-wider uppercase font-sans flex items-center gap-1.5 whitespace-nowrap`}>
                <span className={`h-2 w-2 rounded-full ${modernTheme.bg}`} />
                <span>{resumeData.title || "Target Position / Discipline"}</span>
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-2 shrink-0 md:items-end w-full md:w-auto mt-4 md:mt-0">
            {resumeData.email && (
              <div className="inline-flex items-center gap-2 px-2.5 py-1.5 bg-white shadow-2xs rounded-full border border-slate-200/90 text-[11px] font-mono text-slate-650 tracking-tight">
                <span className={`p-1 bg-slate-50 border border-slate-150 rounded-full ${modernTheme.text}`}>
                  <Mail className="h-3 w-3" />
                </span>
                <span className="truncate">{resumeData.email}</span>
              </div>
            )}
            {resumeData.phone && (
              <div className="inline-flex items-center gap-2 px-2.5 py-1.5 bg-white shadow-2xs rounded-full border border-slate-200/90 text-[11px] font-mono text-slate-650 tracking-tight">
                <span className={`p-1 bg-slate-50 border border-slate-150 rounded-full ${modernTheme.text}`}>
                  <Phone className="h-3 w-3" />
                </span>
                <span>{resumeData.phone}</span>
              </div>
            )}
            {resumeData.location && (
              <div className="inline-flex items-center gap-2 px-2.5 py-1.5 bg-white shadow-2xs rounded-full border border-slate-200/90 text-[11px] font-mono text-slate-650 tracking-tight">
                <span className={`p-1 bg-slate-50 border border-slate-150 rounded-full ${modernTheme.text}`}>
                  <MapPin className="h-3 w-3" />
                </span>
                <span className="truncate">{resumeData.location}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-8 space-y-6">
            {resumeData.summary && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 pb-1.5 mb-2 font-display">
                  {labels.summary}
                </h3>
                <p className="text-xs leading-relaxed text-slate-700 text-left font-sans" style={{ whiteSpace: "pre-line" }}>
                  {resumeData.summary}
                </p>
              </div>
            )}

            {resumeData.experience && resumeData.experience.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 pb-1.5 mb-4 font-display">
                  {labels.experience}
                </h3>
                <div className="space-y-5">
                  {resumeData.experience.map(exp => (
                    <div key={exp.id} className={`relative pl-4 border-l-2 ${modernTheme.border}`}>
                      <div className={`absolute -left-1.5 top-1 h-2.5 w-2.5 rounded-full ${modernTheme.bg}`} />
                      <div className="flex justify-between items-start gap-1">
                        <span className="text-xs font-bold text-slate-900 font-display">{exp.position || "Untitled Position"}</span>
                        <span className="text-[10px] font-mono text-slate-500 shrink-0 uppercase font-semibold">{exp.dateRange}</span>
                      </div>
                      <div className={`text-[10px] font-bold ${modernTheme.text}`}>{exp.company || "Company Corp"}</div>
                      <p className="text-[11px] text-slate-650 leading-relaxed mt-1.5 font-sans whitespace-pre-line">
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="md:col-span-4 md:pl-4 md:border-l border-slate-200/80 space-y-6">
            {resumeData.skills && resumeData.skills.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 pb-1.5 mb-2.5 font-display">
                  {labels.skills}
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {resumeData.skills.map((sk, idx) => (
                    <span key={idx} className="text-[10px] font-bold bg-white text-slate-800 border border-slate-200 px-2 rounded-md shadow-2xs font-sans py-0.5 inline-block cursor-default">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {resumeData.education && resumeData.education.length > 0 && (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400 border-b border-slate-200 pb-1.5 mb-2.5 font-display">
                  {labels.education}
                </h3>
                <div className="space-y-3.5">
                  {resumeData.education.map(edu => (
                    <div key={edu.id} className="text-xs font-sans">
                      <div className="flex justify-between items-start">
                        <p className="font-bold text-slate-900 font-display text-[11px] leading-tight">{edu.degree}</p>
                        <span className="font-mono text-[9px] text-slate-500 font-semibold">{edu.year}</span>
                      </div>
                      <p className="text-slate-500 text-[10px] font-medium leading-none mt-1">{edu.school}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    );
  } else {
    /* ----------------- SLATE DESIGNER TEMPLATE ----------------- */
    const slateTheme = getSlateColors();
    return (
      <div
        id={sheetId}
        className={`w-full md:w-[210mm] md:min-w-[210mm] md:max-w-[210mm] md:h-[297mm] md:min-h-[297mm] md:max-h-[297mm] mx-auto bg-slate-955 text-slate-100 shadow-2xl overflow-hidden transition-all duration-300 p-6 sm:p-8 text-left border border-slate-900 shrink-0 relative ${fontClass} ${className}`}
      >
        {guidelinesOverlay}
        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-5 mb-5 shadow-xl">
          <div className="flex flex-row items-center gap-5 text-left w-full md:w-auto">
            {resumeData.photoUrl ? (
              <div className="p-1.5 bg-slate-950/50 rounded-2xl border border-slate-800 shrink-0 select-none">
                <div className="relative shrink-0 border border-slate-755 bg-slate-900 shadow-xl p-1 overflow-hidden rounded-xl" style={{ width: "3.6cm", height: "4.6cm" }}>
                  <img src={resumeData.photoUrl} alt={resumeData.fullName || "User"} referrerPolicy="no-referrer" className="w-full h-full object-cover block shadow-inner rounded-lg" />
                </div>
              </div>
            ) : (
              <div className="p-1.5 bg-slate-950/50 rounded-2xl border border-slate-800 shrink-0 select-none">
                <div className="border border-slate-755 bg-slate-900 flex flex-col items-center justify-center text-slate-400 shadow-inner rounded-xl shrink-0" style={{ width: "3.6cm", height: "4.6cm" }}>
                  <User className="h-8 w-8 text-slate-500 mb-1" />
                  <span className="text-xs font-semibold tracking-wider text-slate-500">{initials}</span>
                </div>
              </div>
            )}
            <div className="flex flex-col justify-center min-w-[0]">
              <h1 className="text-xl sm:text-2xl font-black tracking-normal uppercase text-white font-display leading-[1.1] truncate">
                {resumeData.fullName || "Your Full Name"}
              </h1>
              <div className={`mt-2.5 inline-flex items-center gap-2 px-3 py-1 bg-slate-950/60 border border-slate-800/80 rounded-full text-[10px] sm:text-xs font-semibold tracking-wide text-slate-300 w-fit whitespace-nowrap`}>
                <span className={`h-1.5 w-1.5 rounded-full ${slateTheme.bullet} animate-pulse`} />
                <span className="text-slate-200">{resumeData.title || "UI/UX DESIGNER"}</span>
              </div>
            </div>
          </div>
          <div className="flex flex-col gap-2 shrink-0 md:items-end w-full md:w-auto mt-4 md:mt-0">
            {resumeData.email && (
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-slate-950/65 rounded-full border border-slate-850 transition duration-300 w-fit text-[11px] font-mono text-slate-300">
                <span className={`p-1 bg-slate-900 border border-slate-800 rounded-full ${slateTheme.text}`}>
                  <Mail className="h-3 w-3" />
                </span>
                <span className="truncate max-w-[180px] sm:max-w-none">{resumeData.email}</span>
              </div>
            )}
            {resumeData.phone && (
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-slate-950/65 rounded-full border border-slate-850 transition duration-300 w-fit text-[11px] font-mono text-slate-300">
                <span className={`p-1 bg-slate-900 border border-slate-800 rounded-full ${slateTheme.text}`}>
                  <Phone className="h-3 w-3" />
                </span>
                <span>{resumeData.phone}</span>
              </div>
            )}
            {resumeData.location && (
              <div className="inline-flex items-center gap-2.5 px-3 py-1.5 bg-slate-950/65 rounded-full border border-slate-850 transition duration-305 w-fit text-[11px] font-mono text-slate-300">
                <span className={`p-1 bg-slate-900 border border-slate-800 rounded-full ${slateTheme.text}`}>
                  <MapPin className="h-3 w-3" />
                </span>
                <span className="truncate max-w-[180px] sm:max-w-none">{resumeData.location}</span>
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
          <div className="md:col-span-4 space-y-6">
            {resumeData.skills && resumeData.skills.length > 0 && (
              <div>
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3.5 flex items-center gap-1.5 font-display">
                  <span className={`h-1.5 w-1.5 rounded-full ${slateTheme.bullet}`} />
                  <span>{labels.skills}</span>
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {resumeData.skills.map((sk, idx) => (
                    <span key={idx} className={`text-[10px] font-semibold bg-slate-900 border border-slate-800 ${slateTheme.borderHover} text-slate-355 px-2.5 py-1 rounded-lg transition-colors cursor-default`}>
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {resumeData.education && resumeData.education.length > 0 && (
              <div>
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3.5 flex items-center gap-1.5 font-display">
                  <span className={`h-1.5 w-1.5 rounded-full ${slateTheme.bullet}`} />
                  <span>{labels.education}</span>
                </h3>
                <div className="space-y-3 font-sans">
                  {resumeData.education.map(edu => (
                    <div key={edu.id} className="p-3 rounded-xl bg-slate-900/60 border border-slate-850">
                      <span className={`text-[9px] font-mono font-bold ${slateTheme.text}`}>{edu.year}</span>
                      <p className="font-bold text-[11px] text-white font-display mt-0.5 leading-tight">{edu.degree}</p>
                      <p className="text-slate-400 text-[10px] font-medium leading-none mt-1">{edu.school}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="md:col-span-8 space-y-6">
            {resumeData.summary && (
              <div className="relative p-5 rounded-2xl bg-gradient-to-b from-slate-900/60 to-slate-900/10 border border-slate-850">
                <span className={`absolute right-4 top-2 text-3xl font-serif ${slateTheme.text} opacity-20 select-none`}>“</span>
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2 flex items-center gap-1.5 font-display">
                  <span className={`h-1.5 w-1.5 rounded-full ${slateTheme.bullet}`} />
                  <span>{labels.summary}</span>
                </h3>
                <p className="text-[11.5px] text-slate-300 leading-relaxed italic text-left font-sans whitespace-pre-line">
                  {resumeData.summary}
                </p>
              </div>
            )}

            {resumeData.experience && resumeData.experience.length > 0 && (
              <div>
                <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-1.5 font-display">
                  <span className={`h-1.5 w-1.5 rounded-full ${slateTheme.bullet}`} />
                  <span>{labels.experience}</span>
                </h3>
                <div className="relative pl-4 border-l border-slate-800 space-y-5">
                  {resumeData.experience.map(exp => (
                    <div key={exp.id} className="relative group text-left">
                      <div className={`absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-slate-950 border ${slateTheme.border} group-hover:${slateTheme.bullet} transition-colors duration-200`} />
                      <div className="flex justify-between items-start gap-1">
                        <span className="text-xs font-bold text-white font-display">{exp.position}</span>
                        <span className={`text-[9px] font-mono ${slateTheme.text} shrink-0`}>{exp.dateRange}</span>
                      </div>
                      <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider font-sans mt-0.5">{exp.company}</div>
                      <p className="text-[11px] text-slate-400 leading-relaxed mt-1.5 font-sans whitespace-pre-line">{exp.description}</p>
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
}
