import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  X, 
  Download, 
  Eye, 
  CheckCircle2, 
  Grid3X3, 
  Compass, 
  Printer, 
  FileCheck2, 
  Maximize, 
  Info, 
  Maximize2, 
  Minimize2,
  Lock,
  ChevronRight
} from "lucide-react";
import { ResumeData } from "../types";
import CVDocumentSheet from "./CVDocumentSheet";

interface CVPrintPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: "English" | "Khmer";
  resumeData: ResumeData;
  activeTemplate: "classic" | "modern" | "slate";
  setActiveTemplate: (tmpl: "classic" | "modern" | "slate") => void;
  accentColor: "default" | "blue" | "emerald" | "indigo" | "rose" | "violet" | "amber";
  setAccentColor: (color: "default" | "blue" | "emerald" | "indigo" | "rose" | "violet" | "amber") => void;
  fontFamily: "sans" | "display" | "mono";
  setFontFamily: (font: "sans" | "display" | "mono") => void;
  handleExportPDF: () => void;
  isExporting: boolean;
}

export default function CVPrintPreviewModal({
  isOpen,
  onClose,
  lang,
  resumeData,
  activeTemplate,
  setActiveTemplate,
  accentColor,
  setAccentColor,
  fontFamily,
  setFontFamily,
  handleExportPDF,
  isExporting,
}: CVPrintPreviewModalProps) {
  const isKhmer = lang === "Khmer";
  const [scale, setScale] = useState<number>(0.6); // Default scaled down for screen fit
  const [showGuidelines, setShowGuidelines] = useState<boolean>(true);
  const [checklist, setChecklist] = useState({
    margins: true,
    fontContrast: true,
    photoRatio: true,
    spacing: false,
  });

  if (!isOpen) return null;

  const toggleCheck = (key: keyof typeof checklist) => {
    setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const getScaleClass = () => {
    return {
      transform: `scale(${scale})`,
      transformOrigin: "top center",
    };
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Outer Shell */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: "spring", damping: 25, stiffness: 350 }}
          className="relative w-full max-w-6xl h-[92vh] max-h-[850px] bg-slate-900 border border-slate-800 rounded-2xl flex flex-col shadow-2xl overflow-hidden text-slate-100 mx-4"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/60 shrink-0">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400 border border-blue-500/20">
                <Printer className="h-5 w-5" />
              </div>
              <div className="text-left">
                <h2 className="text-sm font-extrabold tracking-wide text-white uppercase font-sans">
                  {isKhmer ? "ការបង្ហាញមុនបោះពុម្ពពិន្ទុខ្ពស់ A4" : "High-Fidelity A4 Print Preview"}
                </h2>
                <p className="text-[11px] text-slate-400 font-medium">
                  {isKhmer 
                    ? "ផ្ទៀងផ្ទាត់រឹម ការតម្រឹមពុម្ពអក្សរ និងរូបភាពមុនពេលទាញយកជា PDF" 
                    : "Calibrate margins, layout safe-zones, and typographic contrast before exporting"}
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition duration-200 cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Core Body: Two-Column split */}
          <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
            
            {/* COLUMN 1: Live Simulated Viewport (Left column) */}
            <div className="flex-1 bg-slate-950/60 p-6 flex flex-col items-center justify-start overflow-y-auto relative scrollbar-thin scrollbar-thumb-slate-850">
              
              {/* Scale & Guideline Controls toolbar */}
              <div className="w-full max-w-[210mm] flex flex-wrap justify-between items-center gap-3 bg-slate-900/90 border border-slate-800 rounded-xl px-4 py-2 mb-6 shrink-0 shadow-lg backdrop-blur-md sticky top-0 z-40">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold font-mono text-slate-450 uppercase tracking-widest">Viewport Scale</span>
                  <div className="flex items-center bg-slate-950 border border-slate-800 p-0.5 rounded-lg">
                    <button 
                      onClick={() => setScale(0.4)}
                      className={`text-[10px] font-black px-2.5 py-1 rounded transition cursor-pointer ${scale === 0.4 ? "bg-slate-850 text-blue-400" : "text-slate-500 hover:text-slate-300"}`}
                    >
                      40%
                    </button>
                    <button 
                      onClick={() => setScale(0.6)}
                      className={`text-[10px] font-black px-2.5 py-1 rounded transition cursor-pointer ${scale === 0.6 ? "bg-slate-850 text-blue-400" : "text-slate-500 hover:text-slate-300"}`}
                    >
                      60%
                    </button>
                    <button 
                      onClick={() => setScale(0.85)}
                      className={`text-[10px] font-black px-2.5 py-1 rounded transition cursor-pointer ${scale === 0.85 ? "bg-slate-850 text-blue-400" : "text-slate-500 hover:text-slate-300"}`}
                    >
                      85%
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setShowGuidelines(!showGuidelines)}
                    className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border text-[10px] font-bold transition cursor-pointer ${
                      showGuidelines 
                        ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" 
                        : "bg-slate-950 text-slate-400 border-slate-800 hover:border-slate-700"
                    }`}
                  >
                    <Grid3X3 className="h-3 w-3" />
                    <span>{isKhmer ? "បន្ទាត់វាស់ស្ទង់រឹម" : "Alignment Grid"}</span>
                    <span className="text-[9px] uppercase font-mono opacity-80">{showGuidelines ? "On" : "Off"}</span>
                  </button>
                </div>
              </div>

              {/* A4 Page Viewport container */}
              <div 
                className="relative flex items-start justify-center" 
                style={{ 
                  width: "100%", 
                  height: `${297 * scale + 40}mm`,
                  minHeight: `${297 * scale + 40}mm`
                }}
              >
                <div 
                  className="absolute" 
                  style={getScaleClass()}
                >
                  <CVDocumentSheet
                    resumeData={resumeData}
                    activeTemplate={activeTemplate}
                    lang={lang}
                    accentColor={accentColor}
                    fontFamily={fontFamily}
                    sheetId="print-preview-cv-sheet"
                    showGuidelines={showGuidelines}
                    className="shadow-2xl ring-1 ring-slate-800 border-none transition-transform"
                  />
                </div>
              </div>
            </div>

            {/* COLUMN 2: Quality Check Calibration & Action Sidebar (Right column) */}
            <div className="w-full md:w-[320px] border-t md:border-t-0 md:border-l border-slate-800 bg-slate-900/40 p-5 flex flex-col justify-between overflow-y-auto scrollbar-thin scrollbar-thumb-slate-850 shrink-0">
              <div className="space-y-6">
                
                {/* Visual Settings Shortcut inside pre-view drawer */}
                <div className="bg-slate-900/80 border border-slate-800/80 rounded-xl p-4 text-left">
                  <span className="text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest block mb-3">
                    {isKhmer ? "ការផ្លាស់ប្តូររចនាប័ទ្មរហ័ស" : "Layout Configurations"}
                  </span>
                  
                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] text-slate-400 font-medium block mb-1">Layout Template</label>
                      <div className="grid grid-cols-3 gap-1 bg-slate-950 p-0.5 border border-slate-850 rounded-lg">
                        {(["classic", "modern", "slate"] as const).map(t => (
                          <button
                            key={t}
                            onClick={() => setActiveTemplate(t)}
                            className={`text-[10px] py-1 font-bold rounded capitalize cursor-pointer transition ${
                              activeTemplate === t ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-350"
                            }`}
                          >
                            {t}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] text-slate-400 font-medium block mb-1">Typography Font</label>
                      <div className="grid grid-cols-3 gap-1 bg-slate-950 p-0.5 border border-slate-850 rounded-lg">
                        {(["sans", "display", "mono"] as const).map(f => (
                          <button
                            key={f}
                            onClick={() => setFontFamily(f)}
                            className={`text-[10px] py-1 font-bold rounded capitalize cursor-pointer transition ${
                              fontFamily === f ? "bg-slate-800 text-white" : "text-slate-500 hover:text-slate-350"
                            }`}
                          >
                            {f === "sans" ? "Merriweather" : f === "display" ? "Roboto" : "JetBrains"}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* PDF Calibration Checklist */}
                <div className="space-y-3">
                  <div className="flex items-center gap-1.5 text-[10px] font-bold font-mono text-slate-400 uppercase tracking-widest">
                    <FileCheck2 className="h-3.5 w-3.5 text-blue-400" />
                    <span>{isKhmer ? "ការផ្ទៀងផ្ទាត់លក្ខណៈសម្បត្តិ" : "A4 Print Checklist"}</span>
                  </div>

                  <div className="space-y-2 text-left">
                    {/* Item 1: Margin Safe */}
                    <button
                      onClick={() => toggleCheck("margins")}
                      className={`w-full flex items-start gap-2.5 p-3 rounded-xl border transition ${
                        checklist.margins 
                          ? "bg-emerald-500/[0.03] border-emerald-500/20 text-slate-250" 
                          : "bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-800"
                      }`}
                    >
                      <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 transition ${checklist.margins ? "text-emerald-400" : "text-slate-600"}`} />
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold leading-none">{isKhmer ? "រក្សារឹមសុវត្ថិភាពទំហំ 1.5សង់ទីម៉ែត្រ" : "Margin safezone verified"}</p>
                        <p className="text-[10px] text-slate-500 leading-tight">All content elements sit inside the 15mm printable boundary line.</p>
                      </div>
                    </button>

                    {/* Item 2: High Contrast Font */}
                    <button
                      onClick={() => toggleCheck("fontContrast")}
                      className={`w-full flex items-start gap-2.5 p-3 rounded-xl border transition ${
                        checklist.fontContrast 
                          ? "bg-emerald-500/[0.03] border-emerald-500/20 text-slate-250" 
                          : "bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-800"
                      }`}
                    >
                      <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 transition ${checklist.fontContrast ? "text-emerald-400" : "text-slate-600"}`} />
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold leading-none">{isKhmer ? "ពុម្ពអក្សរច្បាស់ងាយស្រួលអាន" : "Readability & Font contrast"}</p>
                        <p className="text-[10px] text-slate-500 leading-tight">Check if text colors are perfectly legible against their background bands.</p>
                      </div>
                    </button>

                    {/* Item 3: Photo Aspect Ratio */}
                    <button
                      onClick={() => toggleCheck("photoRatio")}
                      className={`w-full flex items-start gap-2.5 p-3 rounded-xl border transition ${
                        checklist.photoRatio 
                          ? "bg-emerald-500/[0.03] border-emerald-500/20 text-slate-250" 
                          : "bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-850"
                      }`}
                    >
                      <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 transition ${checklist.photoRatio ? "text-emerald-400" : "text-slate-600"}`} />
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold leading-none">{isKhmer ? "រូបថតទម្រង់ស្តង់ដារ 3:4" : "Portrait profile ratio check"}</p>
                        <p className="text-[10px] text-slate-500 leading-tight">Portrait rendering is undistorted and formatted to standard rectangular sizes.</p>
                      </div>
                    </button>

                    {/* Item 4: Line Spacing Normalization */}
                    <button
                      onClick={() => toggleCheck("spacing")}
                      className={`w-full flex items-start gap-2.5 p-3 rounded-xl border transition ${
                        checklist.spacing 
                          ? "bg-emerald-500/[0.03] border-emerald-500/20 text-slate-250" 
                          : "bg-slate-950/40 border-slate-850 text-slate-400 hover:border-slate-800"
                      }`}
                    >
                      <CheckCircle2 className={`h-4 w-4 shrink-0 mt-0.5 transition ${checklist.spacing ? "text-emerald-400" : "text-slate-600"}`} />
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold leading-none">{isKhmer ? "គ្មានការហៀរសន្លឹក (A4 limit)" : "A4 height constraints met"}</p>
                        <p className="text-[10px] text-slate-500 leading-tight">Ensure that your experiences do not overflow into multiple unnecessary pages.</p>
                      </div>
                    </button>
                  </div>
                </div>

                {/* Print info banner */}
                <div className="p-3 bg-blue-500/[0.02] border border-blue-500/10 rounded-xl flex items-start gap-2 text-left">
                  <Info className="h-4 w-4 text-blue-400 shrink-0 mt-0.5" />
                  <p className="text-[10px] text-slate-400 leading-relaxed">
                    {isKhmer 
                      ? "គន្លឹះ៖ កំណត់រឹមជា 'None' នៅក្នុងផ្នែកកំណត់ម៉ាស៊ីនបោះពុម្ព ដើម្បីទទួលបានទំហំតម្រឹមក្បាលទំព័រ និងចំហៀងស្មើគ្នាឥតខ្ចោះ។"
                      : "Tip: Remember to select 'None' for margins under Chrome printer preferences to allow color bands to extend to A4 paper bounds."}
                  </p>
                </div>

              </div>

              {/* Action Trigger Buttons */}
              <div className="pt-4 border-t border-slate-800 space-y-2 shrink-0">
                <button
                  id="preview-panel-download-btn"
                  onClick={() => {
                    onClose();
                    // Wait mini timeout to allow modal transitions to complete, yielding clean PDF export sequence background
                    setTimeout(() => {
                      handleExportPDF();
                    }, 300);
                  }}
                  disabled={isExporting}
                  className="w-full flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold py-2.5 px-4 rounded-xl shadow-lg shadow-blue-500/10 cursor-pointer disabled:bg-slate-850 disabled:text-slate-500 transition duration-300"
                >
                  <Download className="h-4 w-4" />
                  <span>{isKhmer ? "ធ្វើការទាញយក PDF" : "Download PDF Now"}</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full text-center text-slate-400 hover:text-white text-xs font-medium py-2 rounded-lg hover:bg-slate-850/30 transition duration-200 cursor-pointer"
                >
                  {isKhmer ? "ត្រឡប់ទៅកែសម្រួល" : "Back to CV Editor"}
                </button>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
