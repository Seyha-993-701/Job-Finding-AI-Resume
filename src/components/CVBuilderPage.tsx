import React, { useState, useTransition, useEffect } from "react";
import { Sparkles, Plus, Trash2, FileText, CheckCircle, RefreshCw, Cpu, Download, ArrowUpRight, HelpCircle, AlertCircle, Copy, Check, Upload, Image, User, Palette, Type, Sliders, Mail, Phone, MapPin, Eye } from "lucide-react";
import { ResumeData, ATSAnalysisResult, WorkExperience, Education } from "../types";
import CVStyleDrawer from "./CVStyleDrawer";
import CVPrintPreviewModal from "./CVPrintPreviewModal";
import CVDocumentSheet from "./CVDocumentSheet";

interface CVBuilderPageProps {
  lang: "English" | "Khmer";
  resumeData: ResumeData;
  setResumeData: React.Dispatch<React.SetStateAction<ResumeData>>;
  atsResult: ATSAnalysisResult | null;
  setAtsResult: (res: ATSAnalysisResult) => void;
  setGlobalScore: (score: number) => void;
}

export default function CVBuilderPage({
  lang,
  resumeData,
  setResumeData,
  atsResult,
  setAtsResult,
  setGlobalScore,
}: CVBuilderPageProps) {
  const isKhmer = lang === "Khmer";
  const [activeTemplate, setActiveTemplate] = useState<"classic" | "modern" | "slate">("modern");
  const [isPending, startTransition] = useTransition();
  const [analyzing, setAnalyzing] = useState(false);
  const [enhancing, setEnhancing] = useState(false);
  const [targetJobTitle, setTargetJobTitle] = useState("");
  const [targetJobDesc, setTargetJobDesc] = useState("");
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  
  // Custom Typography & Color Theme States
  const [accentColor, setAccentColor] = useState<"default" | "blue" | "emerald" | "indigo" | "rose" | "violet" | "amber">("default");
  const [fontFamily, setFontFamily] = useState<"sans" | "display" | "mono">("sans");
  const [isStyleDrawerOpen, setIsStyleDrawerOpen] = useState(false);
  const [isPrintPreviewOpen, setIsPrintPreviewOpen] = useState(false);

  // Skill Adding Field local state
  const [skillInput, setSkillInput] = useState("");

  // Experience Handlers
  const addExperience = () => {
    const newExp: WorkExperience = {
      id: Date.now().toString(),
      company: "",
      position: "",
      dateRange: "",
      description: ""
    };
    setResumeData(prev => ({
      ...prev,
      experience: [...prev.experience, newExp]
    }));
  };

  const updateExperience = (id: string, field: keyof WorkExperience, value: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.map(exp => exp.id === id ? { ...exp, [field]: value } : exp)
    }));
  };

  const removeExperience = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      experience: prev.experience.filter(exp => exp.id !== id)
    }));
  };

  // Education Handlers
  const addEducation = () => {
    const newEdu: Education = {
      id: Date.now().toString(),
      school: "",
      degree: "",
      year: ""
    };
    setResumeData(prev => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
  };

  const updateEducation = (id: string, field: keyof Education, value: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.map(edu => edu.id === id ? { ...edu, [field]: value } : edu)
    }));
  };

  const removeEducation = (id: string) => {
    setResumeData(prev => ({
      ...prev,
      education: prev.education.filter(edu => edu.id !== id)
    }));
  };

  // Skill Handlers
  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!skillInput.trim()) return;
    if (resumeData.skills.includes(skillInput.trim())) {
      setSkillInput("");
      return;
    }
    setResumeData(prev => ({
      ...prev,
      skills: [...prev.skills, skillInput.trim()]
    }));
    setSkillInput("");
  };

  const handleRemoveSkill = (index: number) => {
    setResumeData(prev => ({
      ...prev,
      skills: prev.skills.filter((_, idx) => idx !== index)
    }));
  };

  // Image Upload handler
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setResumeData(prev => ({
          ...prev,
          photoUrl: reader.result as string
        }));
      };
      reader.readAsDataURL(file);
    }
  };

  // Analyze Resume with AI Gaps Optimization
  const handleAnalyzeResume = async () => {
    setAnalyzing(true);
    const resumeText = `
      Name: ${resumeData.fullName}
      Headline: ${resumeData.title}
      Summary: ${resumeData.summary}
      Skills: ${resumeData.skills.join(", ")}
      Experience: ${resumeData.experience.map(exp => `${exp.position} at ${exp.company} (${exp.dateRange}): ${exp.description}`).join("\n")}
      Education: ${resumeData.education.map(edu => `${edu.degree} from ${edu.school} (${edu.year})`).join("\n")}
    `;
    try {
      const res = await fetch("/api/resume/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resumeText, targetJobTitle, targetJobDesc, language: lang })
      });
      if (!res.ok) throw new Error("Analysis failed");
      const data = await res.json();
      setAtsResult(data);
      setGlobalScore(data.atsScore);
    } catch (err) {
      console.error("Gaps analysis error: ", err);
    } finally {
      setAnalyzing(false);
    }
  };

  // Summary Enhancement call to server-side Gemini Proxy API
  const handleEnhanceSummary = async () => {
    setEnhancing(true);
    try {
      const res = await fetch("/api/resume/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          textToEnhance: resumeData.summary || "Motivated developer with positive attitude.",
          focus: "Quantitative metrics, elite active verbs and ATS keywords optimization",
          language: lang
        })
      });
      if (!res.ok) throw new Error("Enhance failed");
      const data = await res.json();
      setResumeData(prev => ({ ...prev, summary: data.enhancedText }));
    } catch (err) {
      console.error("AI enhancement failed: ", err);
    } finally {
      setEnhancing(false);
    }
  };

  // Font family loader helper
  const getSelectedFontClass = () => {
    if (fontFamily === "mono") return "font-mono";
    if (fontFamily === "display") return "font-display";
    return "font-sans";
  };

  // Theme support helpers for each template layout style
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

  // Advanced PDF Export normalizer workflow with html2pdf and OKLCH color translations
  const handleExportPDF = () => {
    const sheet = document.getElementById("physical-cv-sheet");
    if (!sheet) {
      window.print();
      return;
    }
    setIsExporting(true);

    const backupWidth = sheet.style.width;
    const backupMinWidth = sheet.style.minWidth;
    const backupMaxWidth = sheet.style.maxWidth;
    const backupHeight = sheet.style.height;
    const backupMinHeight = sheet.style.minHeight;
    const backupMaxHeight = sheet.style.maxHeight;
    const backupBoxSizing = sheet.style.boxSizing;

    const originalGetComputedStyle = window.getComputedStyle;
    const disabledStyleSheets: { element: any; originalDisabled: boolean }[] = [];
    const restoredInlineStyles = new Map<HTMLElement, string>();
    let tempStyleTag: HTMLStyleElement | null = null;

    // Normalization reset callback
    const resetStyles = () => {
      window.getComputedStyle = originalGetComputedStyle;
      sheet.style.width = backupWidth;
      sheet.style.minWidth = backupMinWidth;
      sheet.style.maxWidth = backupMaxWidth;
      sheet.style.height = backupHeight;
      sheet.style.minHeight = backupMinHeight;
      sheet.style.maxHeight = backupMaxHeight;
      sheet.style.boxSizing = backupBoxSizing;

      disabledStyleSheets.forEach(item => {
        try {
          item.element.disabled = item.originalDisabled;
        } catch (e) {
          console.error("Failed to restore stylesheet status", e);
        }
      });

      if (tempStyleTag && tempStyleTag.parentNode) {
        try {
          tempStyleTag.parentNode.removeChild(tempStyleTag);
        } catch (e) {
          console.error("Failed to remove temporary PDF styles", e);
        }
      }

      restoredInlineStyles.forEach((val, element) => {
        try {
          element.setAttribute("style", val);
        } catch (e) {
          console.error("Failed to restore inline styling", e);
        }
      });
      setIsExporting(false);
    };

    // OKLCH translation helpers
    const convertOklch = (str: string) => {
      if (typeof str !== "string" || !str.includes("oklch")) return str;
      return str.replace(/oklch\(([^)]+)\)/g, (match, oklchValues) => {
        try {
          const parts = oklchValues.trim().split(/[\s,+/]+/);
          if (parts.length < 3) return match;
          const lightPercent = parts[0];
          const L_val = lightPercent.endsWith("%") ? parseFloat(lightPercent) / 100 : parseFloat(lightPercent);
          const chromaPercent = parts[1];
          const C_val = chromaPercent.endsWith("%") ? parseFloat(chromaPercent) / 100 : parseFloat(chromaPercent);
          const huePercent = parts[2];
          const H_val = huePercent.endsWith("%") ? parseFloat(huePercent) / 105 : parseFloat(huePercent);

          let alpha = 1;
          if (parts.length >= 4) {
            const opacity = parts[3];
            alpha = opacity.endsWith("%") ? parseFloat(opacity) / 100 : parseFloat(opacity);
          }

          if (isNaN(L_val) || isNaN(C_val) || isNaN(H_val)) return match;

          const hueRad = (H_val * Math.PI) / 180;
          const a_val = C_val * Math.cos(hueRad);
          const b_val = C_val * Math.sin(hueRad);

          const l = L_val + 0.3963377774 * a_val + 0.2158037573 * b_val;
          const m = L_val - 0.1055613458 * a_val - 0.0638541728 * b_val;
          const s_rgb = L_val - 0.0894841775 * a_val - 1.291485548 * b_val;

          const l3 = l * l * l;
          const m3 = m * m * m;
          const s3 = s_rgb * s_rgb * s_rgb;

          const r_lin = 4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
          const g_lin = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
          const b_lin = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;

          const gamma = (x_linear: number) => {
            const bounded = Math.max(0, Math.min(1, x_linear));
            return bounded <= 0.0031308 ? 12.92 * bounded : 1.055 * Math.pow(bounded, 1 / 2.4) - 0.055;
          };

          const r255 = Math.round(gamma(r_lin) * 255);
          const g255 = Math.round(gamma(g_lin) * 255);
          const b255 = Math.round(gamma(b_lin) * 255);

          return alpha === 1 ? `rgb(${r255}, ${g255}, ${b255})` : `rgba(${r255}, ${g255}, ${b255}, ${alpha})`;
        } catch (e) {
          console.error("Failed to parse oklch color:", oklchValues, e);
          return match;
        }
      });
    };

    const convertOklab = (str: string) => {
      if (typeof str !== "string" || !str.includes("oklab")) return str;
      return str.replace(/oklab\(([^)]+)\)/g, (match, oklabValues) => {
        try {
          const parts = oklabValues.trim().split(/[\s,+/]+/);
          if (parts.length < 3) return match;
          const lightPercent = parts[0];
          const L_val = lightPercent.endsWith("%") ? parseFloat(lightPercent) / 100 : parseFloat(lightPercent);
          const aPercent = parts[1];
          const a_val = aPercent.endsWith("%") ? parseFloat(aPercent) / 100 : parseFloat(aPercent);
          const bPercent = parts[2];
          const b_val = bPercent.endsWith("%") ? parseFloat(bPercent) / 100 : parseFloat(bPercent);

          let alpha = 1;
          if (parts.length >= 4) {
            const opacity = parts[3];
            alpha = opacity.endsWith("%") ? parseFloat(opacity) / 100 : parseFloat(opacity);
          }

          if (isNaN(L_val) || isNaN(a_val) || isNaN(b_val)) return match;

          const l = L_val + 0.3963377774 * a_val + 0.2158037573 * b_val;
          const m = L_val - 0.1055613458 * a_val - 0.0638541728 * b_val;
          const s_rgb = L_val - 0.0894841775 * a_val - 1.291485548 * b_val;

          const l3 = l * l * l;
          const m3 = m * m * m;
          const s3 = s_rgb * s_rgb * s_rgb;

          const r_lin = 4.0767416621 * l3 - 3.3077115913 * m3 + 0.2309699292 * s3;
          const g_lin = -1.2684380046 * l3 + 2.6097574011 * m3 - 0.3413193965 * s3;
          const b_lin = -0.0041960863 * l3 - 0.7034186147 * m3 + 1.707614701 * s3;

          const gamma = (x_linear: number) => {
            const bounded = Math.max(0, Math.min(1, x_linear));
            return bounded <= 0.0031308 ? 12.92 * bounded : 1.055 * Math.pow(bounded, 1 / 2.4) - 0.055;
          };

          const r255 = Math.round(gamma(r_lin) * 255);
          const g255 = Math.round(gamma(g_lin) * 255);
          const b255 = Math.round(gamma(b_lin) * 255);

          return alpha === 1 ? `rgb(${r255}, ${g255}, ${b255})` : `rgba(${r255}, ${g255}, ${b255}, ${alpha})`;
        } catch (e) {
          console.error("Failed to parse oklab color:", oklabValues, e);
          return match;
        }
      });
    };

    sheet.style.width = "210mm";
    sheet.style.minWidth = "210mm";
    sheet.style.maxWidth = "210mm";
    sheet.style.height = "297mm";
    sheet.style.minHeight = "297mm";
    sheet.style.maxHeight = "297mm";
    sheet.style.boxSizing = "border-box";

    // Load html2pdf bundle asynchronously
    const loadHtml2pdf = (): Promise<any> => {
      const cdns = [
        "https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js",
        "https://unpkg.com/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js",
        "https://cdn.jsdelivr.net/npm/html2pdf.js@0.10.1/dist/html2pdf.bundle.min.js"
      ];
      return new Promise((resolve, reject) => {
        if ((window as any).html2pdf) {
          resolve((window as any).html2pdf);
          return;
        }
        let currentIndex = 0;
        const tryLoad = () => {
          if (currentIndex >= cdns.length) {
            reject(new Error("html2pdf failed to load from all available CDNs"));
            return;
          }
          const script = document.createElement("script");
          script.src = cdns[currentIndex];
          script.onload = () => {
            if ((window as any).html2pdf) {
              resolve((window as any).html2pdf);
            } else {
              currentIndex++;
              tryLoad();
            }
          };
          script.onerror = () => {
            currentIndex++;
            tryLoad();
          };
          document.head.appendChild(script);
        };
        tryLoad();
      });
    };

    // PDF compilation runner
    const runPdfCompile = (html2pdfInstance: any) => {
      const options = {
        margin: 0,
        filename: `${(resumeData.fullName || "CV").trim().toLowerCase().replace(/\s+/g, "_")}_cambodia_cv.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2.2, useCORS: true, logging: false, letterRendering: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
      };

      const extractedStyles: string[] = [];
      for (let i = 0; i < document.styleSheets.length; i++) {
        const sheetRef = document.styleSheets[i];
        try {
          const rules = sheetRef.cssRules || sheetRef.rules;
          if (rules) {
            for (let j = 0; j < rules.length; j++) {
              extractedStyles.push(rules[j].cssText);
            }
          }
          if (sheetRef.ownerNode) {
            const owner = sheetRef.ownerNode;
            disabledStyleSheets.push({ element: owner, originalDisabled: sheetRef.disabled || false });
          }
        } catch (err) {
          console.warn("Could not read stylesheet rule context:", err);
        }
      }

      let concatenatedStyles = extractedStyles.join("\n");
      concatenatedStyles = convertOklab(convertOklch(concatenatedStyles));

      tempStyleTag = document.createElement("style");
      tempStyleTag.id = "temp-converted-pdf-styles";
      tempStyleTag.textContent = concatenatedStyles;
      document.head.appendChild(tempStyleTag);

      disabledStyleSheets.forEach(item => {
        try {
          item.element.disabled = true;
        } catch (e) {
          console.error("Failed to disable stylesheet", e);
        }
      });

      // Inline style color normalization
      const childrenNodes = sheet.querySelectorAll("*");
      [sheet, ...Array.from(childrenNodes)].forEach((node: any) => {
        try {
          if (node.style && node.getAttribute("style")) {
            const inlineStr = node.getAttribute("style") || "";
            if (inlineStr.includes("oklch") || inlineStr.includes("oklab")) {
              restoredInlineStyles.set(node, inlineStr);
              for (let x = 0; x < node.style.length; x++) {
                const prop = node.style[x];
                const val = node.style.getPropertyValue(prop);
                if (val.includes("oklch") || val.includes("oklab")) {
                  node.style.setProperty(prop, convertOklab(convertOklch(val)));
                }
              }
            }
          }
        } catch (e) {
          console.error("Failed to translate element inline style", e);
        }
      });

      window.getComputedStyle = function (elem, pseudo) {
        try {
          const realComputed = originalGetComputedStyle.call(window, elem, pseudo);
          return realComputed && new Proxy(realComputed, {
            get(target, propKey) {
              if (propKey === "getPropertyValue") {
                return function (propName: string) {
                  const output = target.getPropertyValue(propName);
                  return convertOklab(convertOklch(output));
                };
              }
              const val = target[propKey as any];
              if (typeof val === "function") return val.bind(target);
              if (typeof val === "string") return convertOklab(convertOklch(val));
              return val;
            }
          }) as CSSStyleDeclaration;
        } catch {
          return originalGetComputedStyle(elem, pseudo);
        }
      };

      html2pdfInstance().set(options).from(sheet).save().then(() => {
        resetStyles();
      }).catch((err: any) => {
        console.error("html2pdf processing failed, falling back to window.print():", err);
        resetStyles();
        window.print();
      });
    };

    if (activeTab !== "preview") {
      setActiveTab("preview");
      setTimeout(() => {
        loadHtml2pdf().then(runPdfCompile).catch(err => {
          console.error(err);
          resetStyles();
          window.print();
        });
      }, 350);
    } else {
      loadHtml2pdf().then(runPdfCompile).catch(err => {
        console.error(err);
        resetStyles();
        window.print();
      });
    }
  };

  return (
    <div id="cv-builder-workspace" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 select-none">
      {/* Top Title Section */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white tracking-tight sm:text-3xl flex items-center gap-2">
            <Sliders className="h-6 w-6 text-blue-400 animate-pulse" />
            <span>{isKhmer ? "ប្រព័ន្ធបង្កើត CV កម្រិតខ្ពស់" : "AI CV Builder Workspace"}</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            {isKhmer
              ? "បញ្ចូលព័ត៌មាន បង្កើនគុណភាពជាមួយ AI និងត្រួតពិនិត្យភាពត្រូវគ្នាជាមួយប្រព័ន្ធចម្រោះការងាររៀបរយ។"
              : "Input professional records, trigger modern copy enhancements, and audit applicant tracking parameters."}
          </p>
        </div>

        {/* Global Toolbar Buttons */}
        <div className="flex flex-wrap items-center gap-2 template-selectors" id="cv-nav-header">
          <div className="bg-slate-900 border border-slate-800 p-0.5 rounded-lg flex inline-flex">
            <button
              id="tab-edit"
              onClick={() => setActiveTab("edit")}
              className={`px-3 py-1 text-xs font-bold transition rounded-md flex items-center gap-1 cursor-pointer ${
                activeTab === "edit" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <User className="h-3.5 w-3.5" />
              <span>{isKhmer ? "កែសម្រួលដឹងនាំ" : "Write CV Info"}</span>
            </button>
            <button
              id="tab-preview"
              onClick={() => setActiveTab("preview")}
              className={`px-3 py-1 text-xs font-bold transition rounded-md flex items-center gap-1 cursor-pointer ${
                activeTab === "preview" ? "bg-slate-800 text-white" : "text-slate-400 hover:text-slate-200"
              }`}
            >
              <FileText className="h-3.5 w-3.5" />
              <span>{isKhmer ? "ពិនិត្យផ្ទាល់" : "Live A4 Preview"}</span>
            </button>
          </div>

          <button
            id="print-preview-modal-btn"
            onClick={() => setIsPrintPreviewOpen(true)}
            className="rounded-lg bg-slate-800 hover:bg-slate-750 border border-slate-700 px-3.5 py-1.5 text-xs font-bold text-slate-300 hover:text-white transition flex items-center gap-1.5 cursor-pointer"
          >
            <Eye className="h-3.5 w-3.5 text-blue-400 font-bold" />
            <span>{isKhmer ? "ការបង្ហាញមុនបោះពុម្ព" : "Print Preview"}</span>
          </button>

          <button
            id="download-pdf-btn"
            onClick={handleExportPDF}
            disabled={isExporting}
            className="rounded-lg bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 border border-blue-500/10 px-4 py-1.5 text-xs font-bold text-white shadow-lg shadow-blue-600/10 transition flex items-center gap-1.5 cursor-pointer"
          >
            {isExporting ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : <Download className="h-3.5 w-3.5" />}
            <span>{isExporting ? (isKhmer ? "កំពុងទាញយក..." : "Compiling...") : (isKhmer ? "ទាញយក PDF" : "Export PDF")}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main interactive column (left col-span-8) */}
        <div className="lg:col-span-8 space-y-6">
          {activeTab === "edit" ? (
            /* ------------------ FORM EDIT VIEW ------------------ */
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 backdrop-blur-xl">
              {/* Header tab */}
              <div className="flex items-center justify-between border-b border-slate-850 pb-4 mb-6">
                <span className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                  {isKhmer ? "ព័ត៌មានផ្ទាល់ខ្លួន" : "Personal Credentials"}
                </span>
                <span className="text-slate-500 text-[10px] uppercase font-mono">Section 1 of 5</span>
              </div>

              {/* Avatar upload section */}
              <div id="cv-photo-editor-well" className="mb-6 p-4 rounded-xl border border-slate-800 bg-slate-950/60 flex flex-col sm:flex-row items-center gap-5">
                <div className="relative group shrink-0">
                  <div className="w-20 h-20 rounded-xl overflow-hidden border border-slate-800 bg-slate-900 flex items-center justify-center transition group-hover:border-blue-500/50 shadow-inner">
                    {resumeData.photoUrl ? (
                      <img src={resumeData.photoUrl} alt="Preview" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex flex-col items-center justify-center text-slate-500">
                        <Image className="h-8 w-8 text-slate-600 mb-1" />
                        <span className="text-[9px] uppercase font-mono tracking-wider">{isKhmer ? "គ្មានរូប" : "No Photo"}</span>
                      </div>
                    )}
                  </div>
                  {resumeData.photoUrl && (
                    <button
                      type="button"
                      id="remove-cv-photo-btn"
                      onClick={() => setResumeData(prev => ({ ...prev, photoUrl: "" }))}
                      className="absolute -top-1.5 -right-1.5 bg-red-500/95 hover:bg-red-600 text-white p-1 rounded-full shadow-lg transition duration-200 cursor-pointer"
                      title={isKhmer ? "លុបរូបភាព" : "Remove Photo"}
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  )}
                </div>

                <div className="flex-1 space-y-3 w-full text-left">
                  <div>
                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-1">
                      {isKhmer ? "រូបថតប្រវត្តិរូបអាជីព" : "Professional Portrait Photo"}
                    </h4>
                    <p className="text-[10px] text-slate-400">
                      {isKhmer ? "ដាក់រូបថតផ្លូវការ ដើម្បីឱ្យសន្លឹក CV មើលទៅកាន់តែមានវិជ្ជាជីវៈ និងទាក់ទាញខ្លាំង។" : "Upload a sleek professional headshot or use high-end corporate sample presets below."}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold tracking-wider cursor-pointer transition shadow-md shadow-blue-600/10 whitespace-nowrap">
                      <Upload className="h-3.5 w-3.5" />
                      <span>{isKhmer ? "បញ្ចូលរូបថត" : "Upload Headshot"}</span>
                      <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                    </label>
                    <button
                      type="button"
                      id="preset-photo-f"
                      onClick={() => setResumeData(prev => ({ ...prev, photoUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400" }))}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 text-[10px] font-mono transition cursor-pointer"
                    >
                      Preset 👩‍💼
                    </button>
                    <button
                      type="button"
                      id="preset-photo-m"
                      onClick={() => setResumeData(prev => ({ ...prev, photoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400" }))}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 text-[10px] font-mono transition cursor-pointer"
                    >
                      Preset 👨‍💼
                    </button>
                    <button
                      type="button"
                      id="preset-photo-t"
                      onClick={() => setResumeData(prev => ({ ...prev, photoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=400" }))}
                      className="px-2.5 py-1.5 rounded-lg border border-slate-800 bg-slate-900 hover:bg-slate-800 text-slate-300 text-[10px] font-mono transition cursor-pointer"
                    >
                      Preset 🧔
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type="text"
                      id="cv-photo-url-input"
                      value={resumeData.photoUrl || ""}
                      onChange={e => setResumeData(prev => ({ ...prev, photoUrl: e.target.value }))}
                      placeholder={isKhmer ? "ឬភ្ជាប់អាសយដ្ឋាន URL រូបភាព..." : "Or paste a custom web image URL..."}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-2.5 py-1.5 text-[10px] text-slate-450 font-mono focus:border-blue-500 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Personal Details Inputs */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1.5">{isKhmer ? "ឈ្មោះពេញ" : "Full Name"}</label>
                  <input
                    id="cv-fullname"
                    type="text"
                    value={resumeData.fullName}
                    onChange={e => setResumeData(prev => ({ ...prev, fullName: e.target.value }))}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                    placeholder="Saman Phyrum"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1.5">{isKhmer ? "តួនាទីបច្ចុប្បន្ន" : "Job Title / Headline"}</label>
                  <input
                    id="cv-title"
                    type="text"
                    value={resumeData.title}
                    onChange={e => setResumeData(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                    placeholder="Senior React & UI Architect"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1.5">{isKhmer ? "អាសយដ្ឋានអ៊ីមែល" : "Email Address"}</label>
                  <input
                    id="cv-email"
                    type="email"
                    value={resumeData.email}
                    onChange={e => setResumeData(prev => ({ ...prev, email: e.target.value }))}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                    placeholder="phyrum.dev@example.com"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1.5">{isKhmer ? "លេខទូរស័ព្ទ" : "Phone Number"}</label>
                  <input
                    id="cv-phone"
                    type="text"
                    value={resumeData.phone}
                    onChange={e => setResumeData(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                    placeholder="+855 12 345 678"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1.5">{isKhmer ? "ទីតាំងបច្ចុប្បន្ន" : "Location"}</label>
                  <input
                    id="cv-location"
                    type="text"
                    value={resumeData.location}
                    onChange={e => setResumeData(prev => ({ ...prev, location: e.target.value }))}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none"
                    placeholder="Phnom Penh, Cambodia"
                  />
                </div>
              </div>

              {/* Summary Editor */}
              <div className="mt-6 text-left">
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase">{isKhmer ? "សេចក្តីសង្ខេបអំពីខ្លួនឯង" : "Professional Summary"}</label>
                  <button
                    id="btn-enhance-summary"
                    onClick={handleEnhanceSummary}
                    disabled={enhancing}
                    className="flex items-center gap-1 text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/20 rounded-md px-2 py-0.5 hover:bg-blue-500/20 transition cursor-pointer"
                  >
                    <Cpu className={`h-3 w-3 ${enhancing ? "animate-spin" : ""}`} />
                    <span>{enhancing ? (isKhmer ? "កំពុងកែសម្រួល..." : "Enhancing...") : (isKhmer ? "កែសម្រួលដោយ AI" : "AI Optimize Summary")}</span>
                  </button>
                </div>
                <textarea
                  id="cv-summary"
                  rows={4}
                  value={resumeData.summary}
                  onChange={e => setResumeData(prev => ({ ...prev, summary: e.target.value }))}
                  className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:border-blue-500 focus:outline-none leading-relaxed"
                  placeholder={isKhmer ? "សរសេរពីគោលបំណង ជំនាញឈានមុខ និងបទពិសោធន៍របស់អ្នក" : "Highly energetic application builder with expertise in high-performance websites..."}
                />
              </div>

              {/* Skills Editor */}
              <div className="mt-8 border-t border-slate-850 pt-6 text-left">
                <span className="text-sm font-bold text-slate-200 uppercase tracking-wider block mb-4">{isKhmer ? "ជំនាញបច្ចេកទេស និងទន់" : "Skills Portfolio"}</span>
                <form id="skill-add-form" onSubmit={handleAddSkill} className="flex gap-2 mb-3">
                  <input
                    id="skill-entry-input"
                    type="text"
                    value={skillInput}
                    onChange={e => setSkillInput(e.target.value)}
                    className="flex-1 rounded-lg border border-slate-800 bg-slate-950 px-3 py-1.5 text-xs text-white focus:border-blue-500 focus:outline-none"
                    placeholder={isKhmer ? "ឧទហរណ៍៖ React, Node.js, UI Architecture" : "e.g., React Core, TypeScript, NextJS"}
                  />
                  <button type="submit" id="skill-add-submit" className="rounded-lg bg-blue-600 text-white hover:bg-blue-500 px-4 py-1.5 text-xs font-semibold flex items-center gap-1 cursor-pointer">
                    <Plus className="h-3.5 w-3.5" />
                    <span>{isKhmer ? "បន្ថែម" : "Add"}</span>
                  </button>
                </form>
                <div className="flex flex-wrap gap-1.5">
                  {resumeData.skills.length === 0 ? (
                    <span className="text-xs text-slate-500 italic">{isKhmer ? "ពុំទាន់មានជំនាញបន្ថែមនៅឡើយ" : "No competencies listed yet. Add some above!"}</span>
                  ) : (
                    resumeData.skills.map((sk, idx) => (
                      <span key={idx} className="rounded bg-slate-950 border border-slate-850 px-2 py-0.5 text-xs text-slate-300 flex items-center gap-1.5">
                        <span>{sk}</span>
                        <button type="button" id={`remove-skill-${idx}`} onClick={() => handleRemoveSkill(idx)} className="text-red-500 hover:text-red-400 font-bold text-[10px] leading-none">
                          ×
                        </button>
                      </span>
                    ))
                  )}
                </div>
              </div>

              {/* Work Chronicle Editor */}
              <div className="mt-8 border-t border-slate-850 pt-6 text-left">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold text-slate-200 uppercase tracking-wider">{isKhmer ? "បទពិសោធន៍ការងារ" : "Work Chronicle"}</span>
                  <button type="button" id="add-experience-btn" onClick={addExperience} className="flex items-center gap-1 rounded bg-slate-950 border border-slate-800 hover:bg-slate-900 px-3 py-1 text-xs font-semibold text-blue-400 cursor-pointer">
                    <Plus className="h-3.5 w-3.5" />
                    <span>{isKhmer ? "បន្ថែមការងារ" : "Add Experience"}</span>
                  </button>
                </div>
                <div className="space-y-4">
                  {resumeData.experience.length === 0 ? (
                    <div className="text-center py-6 border border-dashed border-slate-800 rounded-lg text-slate-500 text-xs">
                      {isKhmer ? "ចុចប៊ូតុងខាងលើ ដើម្បីបន្ថែមគំរូបទពិសោធន៍ការងារ" : "No professional experience listed yet."}
                    </div>
                  ) : (
                    resumeData.experience.map(exp => (
                      <div key={exp.id} className="p-4 rounded-xl bg-slate-950/60 border border-slate-850 relative">
                        <button onClick={() => removeExperience(exp.id)} id={`del-exp-${exp.id}`} className="absolute top-4 right-4 p-1 text-slate-500 hover:text-red-400 transition" title="Delete entry">
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-2.5">
                          <div>
                            <label className="block text-[10px] text-slate-400 uppercase mb-1">Company</label>
                            <input
                              type="text"
                              id={`exp-company-${exp.id}`}
                              value={exp.company}
                              onChange={e => updateExperience(exp.id, "company", e.target.value)}
                              className="w-full rounded border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-white"
                              placeholder="Fictional Tech Ltd"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 uppercase mb-1">Position</label>
                            <input
                              type="text"
                              id={`exp-pos-${exp.id}`}
                              value={exp.position}
                              onChange={e => updateExperience(exp.id, "position", e.target.value)}
                              className="w-full rounded border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-white"
                              placeholder="Junior Web Developer"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 uppercase mb-1">Dates</label>
                            <input
                              type="text"
                              id={`exp-dates-${exp.id}`}
                              value={exp.dateRange}
                              onChange={e => updateExperience(exp.id, "dateRange", e.target.value)}
                              className="w-full rounded border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-white"
                              placeholder="2023 - Present"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[10px] text-slate-400 uppercase mb-1">{isKhmer ? "ការពិពណ៌នាលម្អិត" : "Achievements & Responsibilities"}</label>
                          <textarea
                            rows={3}
                            id={`exp-desc-${exp.id}`}
                            value={exp.description}
                            onChange={e => updateExperience(exp.id, "description", e.target.value)}
                            className="w-full rounded border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs text-white leading-relaxed"
                            placeholder="Describe what you built..."
                          />
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Education Chronicle Editor */}
              <div className="mt-8 border-t border-slate-850 pt-6 text-left">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold text-slate-200 uppercase tracking-wider">{isKhmer ? "ប្រវត្តិការសិក្សា" : "Academic Achievements"}</span>
                  <button type="button" id="add-education-btn" onClick={addEducation} className="flex items-center gap-1 rounded bg-slate-950 border border-slate-800 hover:bg-slate-900 px-3 py-1 text-xs font-semibold text-blue-400 cursor-pointer">
                    <Plus className="h-3.5 w-3.5" />
                    <span>{isKhmer ? "បន្ថែមការសិក្សា" : "Add Education"}</span>
                  </button>
                </div>
                <div className="space-y-4">
                  {resumeData.education.length === 0 ? (
                    <span className="text-xs text-slate-500 italic block text-center py-4 border border-dashed border-slate-800 rounded-lg">
                      {isKhmer ? "ពុំទាន់មានប្រវត្តិសិក្សានៅឡើយទេ" : "No academic history is specified."}
                    </span>
                  ) : (
                    resumeData.education.map(edu => (
                      <div key={edu.id} className="p-4 rounded-xl bg-slate-950/60 border border-slate-850 relative">
                        <button onClick={() => removeEducation(edu.id)} id={`del-edu-${edu.id}`} className="absolute top-4 right-4 p-1 text-slate-500 hover:text-red-400 transition">
                          <Trash2 className="h-4 w-4" />
                        </button>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                          <div>
                            <label className="block text-[10px] text-slate-400 uppercase mb-1">{isKhmer ? "គ្រឹះស្ថានសិក្សា" : "School/University"}</label>
                            <input
                              type="text"
                              id={`edu-school-${edu.id}`}
                              value={edu.school}
                              onChange={e => updateEducation(edu.id, "school", e.target.value)}
                              className="w-full rounded border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-white"
                              placeholder="RUPP, Phnom Penh"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 uppercase mb-1">{isKhmer ? "សញ្ញាបត្រ / មុខវិជ្ជា" : "Degree / Field of Study"}</label>
                            <input
                              type="text"
                              id={`edu-deg-${edu.id}`}
                              value={edu.degree}
                              onChange={e => updateEducation(edu.id, "degree", e.target.value)}
                              className="w-full rounded border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-white"
                              placeholder="B.S. Computer Science"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-slate-400 uppercase mb-1">{isKhmer ? "ឆ្នាំសិក្សា" : "Graduation Year"}</label>
                            <input
                              type="text"
                              id={`edu-year-${edu.id}`}
                              value={edu.year}
                              onChange={e => updateEducation(edu.id, "year", e.target.value)}
                              className="w-full rounded border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs text-white"
                              placeholder="2024"
                            />
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* ------------------ PAPER PREVIEW RENDER BLOCK ------------------ */
            <div className="space-y-4 font-sans text-left">
              {/* Template Selectors */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 template-selectors">
                <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 max-w-fit gap-1 select-none items-center">
                  <button
                    id="tmpl-classic"
                    onClick={() => setActiveTemplate("classic")}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition cursor-pointer ${
                      activeTemplate === "classic" ? "bg-white text-slate-950 shadow-md" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isKhmer ? "គំរូទូទៅ (Classic)" : "Classic Split"}
                  </button>
                  <button
                    id="tmpl-modern"
                    onClick={() => setActiveTemplate("modern")}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition cursor-pointer ${
                      activeTemplate === "modern" ? "bg-blue-600 text-white shadow-md" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isKhmer ? "គំរូទំនើប (Tech)" : "Tech Minimal"}
                  </button>
                  <button
                    id="tmpl-slate"
                    onClick={() => setActiveTemplate("slate")}
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase transition cursor-pointer ${
                      activeTemplate === "slate" ? "bg-violet-600 text-white shadow-md" : "text-slate-400 hover:text-white"
                    }`}
                  >
                    {isKhmer ? "គំរូសម័យថោល (Slate)" : "Slate Designer"}
                  </button>
                </div>

                {/* Theme Customizer Drawer Trigger Panel */}
                <button
                  id="trigger-drawer-btn"
                  onClick={() => setIsStyleDrawerOpen(true)}
                  className="flex items-center gap-1 text-[11px] font-bold text-white bg-slate-900 hover:bg-slate-850 border border-slate-800 rounded-lg px-3 py-1.5 cursor-pointer whitespace-nowrap transition cursor-pointer shrink-0"
                >
                  <Palette className="h-3.5 w-3.5 text-blue-400" />
                  <span>{isKhmer ? "ប្លង់ និងរចនាប័ទ្ម 🎨" : "Configure Styles 🎨"}</span>
                </button>
              </div>

              {/* Print advice */}
              <div className="rounded-xl border border-blue-500/10 bg-slate-950/40 p-4 flex items-start gap-3 text-xs text-blue-400 template-selectors">
                <AlertCircle className="h-5 w-5 text-blue-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-bold text-left">
                    {isKhmer ? "💡 គន្លឹះដើម្បីទាញយកសន្លឹក CV ទំហំ A4 ឱ្យស្អាតឥតខ្ចោះ" : "💡 Pro-tips for perfect A4 Paper PDF export:"}
                  </p>
                  <p className="text-[11px] text-slate-450 leading-relaxed text-left">
                    {isKhmer
                      ? "បន្ទាប់ពីចុចប៊ូតុង 'ទាញយក PDF' ខាងលើ (ឬប្រើ Ctrl+P)៖ (1) កំណត់ម៉ាស៊ីនបោះពុម្ពជា 'Save as PDF' (2) ជ្រើសរើសទំហំក្រដាស 'A4' (3) កំណត់រឹម/Margins ជា 'None' និង (4) គូសធីកលើ 'Background graphics' ដើម្បីឱ្យរូបថត និងពណ៌ទំព័រទាំងស្រុងបង្ហាញពេញលេញ។"
                      : "After clicking 'Export PDF' (or Ctrl/Cmd+P): (1) Set Destination to 'Save as PDF' (2) Set Paper Size to 'A4' (3) Set Margins to 'None' (to utilize full width) (4) Check 'Background graphics' to render color bands and your professional portrait."}
                  </p>
                </div>
              </div>

              {/* Live Render Area */}
              <div className="flex justify-center w-full overflow-x-auto p-2 scrollbar-thin scrollbar-thumb-slate-800">
                <CVDocumentSheet
                  resumeData={resumeData}
                  activeTemplate={activeTemplate}
                  lang={lang}
                  accentColor={accentColor}
                  fontFamily={fontFamily}
                  sheetId="physical-cv-sheet"
                />
              </div>
            </div>
          )}
        </div>

        {/* ATS Gaps Optimization Right Panel Side (col-span-4) */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-3 flex items-center gap-1.5 font-sans">
              <Cpu className="h-4 w-4 text-blue-400" />
              <span>{isKhmer ? "កំណត់គោលដៅការងារ" : "Target Career Filters"}</span>
            </h3>

            <div className="space-y-3.5 text-left">
              <div>
                <label className="block text-[10px] font-medium text-slate-405 mb-1">{isKhmer ? "ឈ្មោះការងារចង់បាន" : "Target Job Title"}</label>
                <input
                  id="target-job-title"
                  type="text"
                  value={targetJobTitle}
                  onChange={e => setTargetJobTitle(e.target.value)}
                  className="w-full rounded bg-slate-950 border border-slate-850 px-2.5 py-1.5 text-xs text-white placeholder-slate-650 focus:border-blue-500 focus:outline-none"
                  placeholder="e.g., Lead React Web Developer"
                />
              </div>

              <div>
                <label className="block text-[10px] font-medium text-slate-450 mb-1">{isKhmer ? "ការពិពណ៌នាការងារ (គំរូ)" : "Target Job Description (Optional)"}</label>
                <textarea
                  id="target-job-desc"
                  rows={3}
                  value={targetJobDesc}
                  onChange={e => setTargetJobDesc(e.target.value)}
                  className="w-full rounded bg-slate-950 border border-slate-850 px-2.5 py-1.5 text-xs text-white placeholder-slate-650 focus:border-blue-500 focus:outline-none leading-relaxed"
                  placeholder="Paste keyword specifications here..."
                />
              </div>

              <button
                id="analyze-run-btn"
                onClick={handleAnalyzeResume}
                disabled={analyzing}
                className="w-full flex items-center justify-center gap-1.5 rounded-lg bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 p-2.5 text-xs font-bold text-white shadow-md disabled:opacity-40 transition cursor-pointer"
              >
                {analyzing ? (
                  <>
                    <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                    <span>{isKhmer ? "កំពុងវិភាគទិន្នន័យ..." : "Analyzing Resume Gaps..."}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5 text-blue-200" />
                    <span>{isKhmer ? "ត្រួតពិនិត្យពិន្ទុ ATS" : "Analyze & Calculate Score"}</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* ATS results presentation */}
          {atsResult ? (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 space-y-5 animate-in fade-in duration-300 text-left">
              <div className="text-center">
                <span className="text-[10px] font-mono text-slate-500 uppercase block tracking-wider mb-2">ATS SCORECARD</span>
                <div className="relative inline-flex h-24 w-24 items-center justify-center">
                  <svg className="h-full w-full transform -rotate-[90deg]" viewBox="0 0 36 36">
                    <path className="text-slate-800" strokeWidth="3" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path
                      className="text-emerald-400 transition-all duration-1000"
                      strokeDasharray={`${atsResult.atsScore}, 100`}
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      stroke="currentColor"
                      fill="none"
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                    />
                  </svg>
                  <div className="absolute text-center">
                    <span className="text-2xl font-black text-white">{atsResult.atsScore}</span>
                    <span className="text-slate-400 text-[10px] font-mono block">/100</span>
                  </div>
                </div>
                <div className="mt-3">
                  <p className="text-xs font-bold text-white">
                    {atsResult.atsScore >= 80 ? (isKhmer ? "ពិន្ទុខ្ពស់អស្ចារ្យ" : "Strong Score!") : (isKhmer ? "ពិន្ទុមធ្យម (ត្រូវការកែលម្អ)" : "Optimization Suggested")}
                  </p>
                  <p className="text-[10px] text-slate-400 leading-normal mt-1">
                    {isKhmer
                      ? "CV របស់អ្នកមានលក្ខណៈសមរម្យល្អ ប៉ុន្តែត្រូវការការបន្ថែមពាក្យគន្លឹះដើម្បីទាញយកអត្ថប្រយោជន៍ពេញលេញ។"
                      : "Passed benchmark screening guidelines. Review identified issues below to boost visibility."}
                  </p>
                </div>
              </div>

              {atsResult.grammarCorrections && atsResult.grammarCorrections.length > 0 && (
                <div className="border-t border-slate-800 pt-3">
                  <span className="text-[10px] font-mono text-slate-400 block mb-2 uppercase tracking-wide">{isKhmer ? "ការកែសម្រួលល្បះ និងវេយ្យាករណ៍" : "Stylistic Corrections"}</span>
                  <div className="space-y-1.5 overflow-hidden">
                    {atsResult.grammarCorrections.map((corr, idx) => (
                      <div key={idx} className="p-2 rounded bg-slate-950 text-left border border-slate-850">
                        <p className="text-[10px] text-red-400 italic line-through font-mono">"{corr.original}"</p>
                        <p className="text-[10px] text-emerald-400 font-semibold mt-0.5">➔ "{corr.suggested}"</p>
                        <p className="text-[9px] text-slate-500 mt-1">{corr.reason}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {atsResult.oneClickSummary && (
                <div className="border-t border-slate-800 pt-3 text-left">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wide">AI Recommendation summary (Pre-Optimized)</span>
                    <button
                      id="copy-summary-rec"
                      onClick={() => {
                        navigator.clipboard.writeText(atsResult.oneClickSummary || "");
                        setCopiedSummary(true);
                        setTimeout(() => setCopiedSummary(false), 2000);
                      }}
                      className="text-[10px] text-blue-400 hover:text-white flex items-center gap-1 cursor-pointer"
                    >
                      {copiedSummary ? <CheckCircle className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                      <span>{copiedSummary ? "Copied!" : "Copy"}</span>
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-350 bg-slate-950 p-2.5 rounded border border-slate-850 leading-relaxed italic">"{atsResult.oneClickSummary}"</p>
                  <button
                    id="apply-summary-direct"
                    onClick={() => setResumeData(prev => ({ ...prev, summary: atsResult.oneClickSummary || "" }))}
                    className="w-full text-center text-[10px] text-blue-400 bg-blue-600/10 border border-blue-500/10 hover:bg-blue-600/20 py-1 rounded mt-2 cursor-pointer font-bold"
                  >
                    Apply directly to CV
                  </button>
                </div>
              )}

              {atsResult.keywordsToInclude && atsResult.keywordsToInclude.length > 0 && (
                <div className="border-t border-slate-800 pt-3 text-left">
                  <span className="text-[10px] font-mono text-slate-400 block mb-1.5 uppercase tracking-wide">Suggested Search Density Keywords</span>
                  <div className="flex flex-wrap gap-1">
                    {atsResult.keywordsToInclude.map((kw, idx) => (
                      <span key={idx} className="text-[9px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/5 cursor-default">
                        # {kw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-8 text-center text-slate-500 text-xs text-left">
              <AlertCircle className="h-8 w-8 text-slate-600 mx-auto mb-2" />
              <p>{isKhmer ? "ចុចប៊ូតុងខាងលើ ដើម្បីដំណើរការការវិភាគពិន្ទុ ATS និងទទួលបានអនុសាសន៍កែសម្រួលពី AI។" : "Click 'Analyze & Calculate Score' to generate full-scale candidate analytics."}</p>
            </div>
          )}
        </div>
      </div>

      {/* Slide-out Customizer Drawer Panel overlay */}
      <CVStyleDrawer
        isOpen={isStyleDrawerOpen}
        onClose={() => setIsStyleDrawerOpen(false)}
        activeTemplate={activeTemplate}
        setActiveTemplate={setActiveTemplate}
        lang={lang}
        accentColor={accentColor}
        setAccentColor={setAccentColor}
        fontFamily={fontFamily}
        setFontFamily={setFontFamily}
      />

      {/* Print Preview high fidelity model */}
      <CVPrintPreviewModal
        isOpen={isPrintPreviewOpen}
        onClose={() => setIsPrintPreviewOpen(false)}
        lang={lang}
        resumeData={resumeData}
        activeTemplate={activeTemplate}
        setActiveTemplate={setActiveTemplate}
        accentColor={accentColor}
        setAccentColor={setAccentColor}
        fontFamily={fontFamily}
        setFontFamily={setFontFamily}
        handleExportPDF={handleExportPDF}
        isExporting={isExporting}
      />
    </div>
  );
}
