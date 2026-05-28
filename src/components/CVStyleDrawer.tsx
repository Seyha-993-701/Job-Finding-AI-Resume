import React from "react";
import { X, Check, Palette, Type, Layout, HelpCircle } from "lucide-react";

interface CVStyleDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activeTemplate: "classic" | "modern" | "slate";
  setActiveTemplate: (tmpl: "classic" | "modern" | "slate") => void;
  lang: "English" | "Khmer";
  accentColor: "default" | "blue" | "emerald" | "indigo" | "rose" | "violet" | "amber";
  setAccentColor: (color: "default" | "blue" | "emerald" | "indigo" | "rose" | "violet" | "amber") => void;
  fontFamily: "sans" | "display" | "mono";
  setFontFamily: (font: "sans" | "display" | "mono") => void;
}

export default function CVStyleDrawer({
  isOpen,
  onClose,
  activeTemplate,
  setActiveTemplate,
  lang,
  accentColor,
  setAccentColor,
  fontFamily,
  setFontFamily,
}: CVStyleDrawerProps) {
  const isKhmer = lang === "Khmer";

  if (!isOpen) return null;

  const templatesList = [
    {
      id: "classic" as const,
      name: isKhmer ? "គំរូទូទៅ (Classic Split)" : "Classic Split",
      category: isKhmer ? "រចនាសាមញ្ញ មានទម្រង់ប្រពៃណី" : "Conservative / Traditional Form",
      desc: isKhmer
        ? "ល្អបំផុតសម្រាប់ស្ថាប័នរដ្ឋ ធនាគារ សហគ្រាសធំៗ និងមុខតំណែងទូទៅ។"
        : "Traditional split style optimized for finance, corporate and conventional screenings.",
    },
    {
      id: "modern" as const,
      name: isKhmer ? "គំរូទំនើប (Tech Minimal)" : "Tech Minimal",
      category: isKhmer ? "រចនាតែមួយទំព័រ ស្អាត និងទាន់សម័យ" : "High Contrast Tech Format",
      desc: isKhmer
        ? "ល្អបំផុតសម្រាប់ផ្នែកព័ត៌មានវិទ្យា (IT) ក្រុមហ៊ុនបច្ចេកវិទ្យា និងអាជីវកម្មថ្មីៗ។"
        : "Contemporary single-page style featuring teal highlights for agencies and tech candidates.",
    },
    {
      id: "slate" as const,
      name: isKhmer ? "គំរូសម័យថោល (Slate Designer)" : "Slate Designer",
      category: isKhmer ? "ប្រណិត ជាមួយពណ៌ផ្ទៃងងឹតរៀបរយ" : "Luxury Dark Theme Layout",
      desc: isKhmer
        ? "ល្អបំផុតសម្រាប់អ្នករចនាប្លង់ UI/UX, Creative Experts និងសហគ្រាសសម័យថ្មី។"
        : "Elegant dark design with violet buttons for high-end graphic creatives and developers.",
    },
  ];

  const colorsList = [
    { id: "default" as const, name: isKhmer ? "ស្វ័យប្រវត្ត" : "Template Default", value: "bg-slate-700 border-slate-500" },
    { id: "blue" as const, name: isKhmer ? "ខៀវរាជ" : "Royal Blue", value: "bg-blue-600 border-blue-400" },
    { id: "emerald" as const, name: isKhmer ? "មរកត" : "Fresh Emerald", value: "bg-emerald-600 border-emerald-400" },
    { id: "indigo" as const, name: isKhmer ? "ខៀវទឹករលក" : "Ocean Indigo", value: "bg-indigo-650 border-indigo-400" },
    { id: "rose" as const, name: isKhmer ? "ពណ៌ផ្កាឈូកក្រហម" : "Luxury Rose", value: "bg-rose-500 border-rose-350" },
    { id: "violet" as const, name: isKhmer ? "វីយូឡែត" : "Velvet Violet", value: "bg-violet-600 border-violet-400" },
    { id: "amber" as const, name: isKhmer ? "លឿងទុំ" : "Classic Amber", value: "bg-amber-500 border-amber-300" },
  ];

  const fontsList = [
    { id: "sans" as const, name: isKhmer ? "អក្សរស្ទីល Merriweather / Inter" : "Merriweather Serif & Inter", label: "Merriweather" },
    { id: "display" as const, name: isKhmer ? "អក្សរធំ Roboto Slab / Outfit" : "Roboto Slab & Outfit Display", label: "Roboto Slab" },
    { id: "mono" as const, name: isKhmer ? "ម៉ូណូ JetBrains" : "Technical Code Mono", label: "JetBrains" },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans select-none" id="style-customizer-drawer">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-slate-950/65 backdrop-blur-xs transition-opacity" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        {/* Drawer panel */}
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 text-left flex flex-col justify-between shadow-2xl relative">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Palette className="h-5 w-5 text-blue-400" />
              <div>
                <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                  {isKhmer ? "ការរៀបចំពុម្ពប្លង់ និងប្រព័ន្ធពណ៌" : "Visual Layout & Styles"}
                </h3>
                <p className="text-[10px] text-slate-400 mt-0.5">
                  {isKhmer ? "កំណត់ការបង្ហាញសន្លឹកប្រវត្តិរូបភ្លាមៗ" : "Tailor typography, accents, and structures"}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Body Content */}
          <div className="flex-1 overflow-y-auto p-6 space-y-8">
            
            {/* Section 1: Choose Template Layout */}
            <div className="space-y-3.5">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Layout className="h-3.5 w-3.5 text-blue-400" />
                <span>{isKhmer ? "ជ្រើសរើសទម្រង់គំរូ" : "1. Layout Skeleton Type"}</span>
              </h4>
              <div className="space-y-3">
                {templatesList.map((tmpl) => {
                  const isSelected = activeTemplate === tmpl.id;
                  return (
                    <div
                      key={tmpl.id}
                      onClick={() => setActiveTemplate(tmpl.id)}
                      className={`p-4 rounded-xl border transition-all duration-200 cursor-pointer text-left relative ${
                        isSelected
                          ? "bg-blue-600/15 border-blue-500 shadow-md shadow-blue-500/5 text-blue-100"
                          : "bg-slate-950/60 border-slate-800 hover:bg-slate-950 hover:border-slate-750 text-slate-350"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-bold text-white">{tmpl.name}</span>
                        {isSelected && <span className="h-4 w-4 rounded-full bg-blue-500 flex items-center justify-center"><Check className="h-2.5 w-2.5 text-white" /></span>}
                      </div>
                      <span className="text-[10px] text-slate-400 block font-mono uppercase mb-2">{tmpl.category}</span>
                      <p className="text-[10.5px] text-slate-450 leading-relaxed font-sans">{tmpl.desc}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Section 2: Choose Accent Color */}
            <div className="space-y-3.5">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Palette className="h-3.5 w-3.5 text-blue-400" />
                <span>{isKhmer ? "២. ពណ៌ចម្បង និងពណ៌លម្អ" : "2. Accent Color Swatches"}</span>
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {colorsList.map((color) => {
                  const isSelected = accentColor === color.id;
                  return (
                    <button
                      key={color.id}
                      onClick={() => setAccentColor(color.id)}
                      className={`flex items-center gap-2 p-2.5 rounded-lg border text-left transition cursor-pointer ${
                        isSelected
                          ? "bg-slate-955 border-slate-700 border-2"
                          : "bg-slate-950/50 border-slate-850 hover:bg-slate-950"
                      }`}
                    >
                      <span className={`h-4 w-4 rounded-full shrink-0 ${color.value} border`} />
                      <span className={`text-[10.5px] truncate ${isSelected ? "font-bold text-white" : "text-slate-400"}`}>
                        {color.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Section 3: Typography choices */}
            <div className="space-y-3.5">
              <h4 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Type className="h-3.5 w-3.5 text-blue-400" />
                <span>{isKhmer ? "៣. ប្រព័ន្ធស្ទីលអក្សរ" : "3. Typography Pairing"}</span>
              </h4>
              <div className="space-y-2">
                {fontsList.map((font) => {
                  const isSelected = fontFamily === font.id;
                  return (
                    <button
                      key={font.id}
                      onClick={() => setFontFamily(font.id)}
                      className={`w-full flex items-center justify-between p-3 rounded-lg border text-left transition cursor-pointer ${
                        isSelected
                          ? "bg-slate-950 border-blue-500 border-2 text-white"
                          : "bg-slate-950/40 border-slate-850 hover:bg-slate-950 hover:border-slate-800 text-slate-400"
                      }`}
                    >
                      <div>
                        <p className={`text-xs font-semibold ${isSelected ? "text-white" : "text-slate-300"}`}>{font.name}</p>
                        <p className="text-[9px] text-slate-500 font-mono mt-0.5 uppercase">CSS Variable Reference</p>
                      </div>
                      <span className="text-[10px] font-medium bg-slate-900 border border-slate-850 px-2 py-0.5 rounded text-slate-400 font-mono">
                        {font.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Drawer Footer */}
          <div className="p-6 border-t border-slate-800 bg-slate-950/40 text-center">
            <button
              onClick={onClose}
              className="w-full bg-blue-600 hover:bg-blue-500 text-white rounded-lg py-2.5 text-xs font-bold shadow-md shadow-blue-600/10 transition cursor-pointer"
            >
              {isKhmer ? "អនុវត្តការរចនា និងរក្សាទុក" : "Apply Design Settings"}
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
