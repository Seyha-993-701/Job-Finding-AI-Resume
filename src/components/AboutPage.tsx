import React from "react";
import { Award, Shield, Sparkles, TrendingUp, Users } from "lucide-react";

interface AboutPageProps {
  lang: "English" | "Khmer";
}

export default function AboutPage({ lang }: AboutPageProps) {
  const isKhmer = lang === "Khmer";

  return (
    <div id="about-us-workspace" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 text-left">
      
      {/* Title zone */}
      <h2 className="text-3xl font-extrabold text-white text-center sm:text-4xl mb-4">
        {isKhmer ? "អំពីបេសកកម្មអាជីពរបស់យើង" : "Unifying Technology & Careers"}
      </h2>
      <p className="text-xs text-slate-400 text-center max-w-xl mx-auto mb-12">
        {isKhmer 
          ? "ស្វែងយល់ការគិតគូរពីក្រោយប្រព័ន្ធកែសម្រួល CV និងបណ្តុះបណ្តាលសម្ភាសន៍របស់ CV Match AI សម្រាប់ទីផ្សារបច្ចុប្បន្ន។"
          : "Discover some of the engineering structures supporting Cambodia's progressive career platforms."}
      </p>

      {/* Content layout */}
      <div className="space-y-8">
        
        {/* Core Vision */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20">
              <Sparkles className="h-5 w-5" />
            </div>
            <h3 className="text-base font-bold text-white uppercase tracking-wider">{isKhmer ? "ទស្សនវិស័យចម្បង" : "The Primary Vision"}</h3>
          </div>
          
          <p className="text-xs text-slate-300 leading-relaxed">
            {isKhmer 
              ? "យើងជឿជាក់ថាមនុស្សគ្រប់រូបគួរតែទទួលបានការណែនាំពី HR ជំនាញល្អបំផុត ទោះបីជាពួកគេមានលទ្ធភាពទទួលបានហិរញ្ញវត្ថុតិចតួចក៏ដោយ។ តាមរយៈការរួមបញ្ចូលគ្នានៃ Gemini Large Language Models យើងអាចយកចំណេះដឹងពី HR លំអិតមកបកស្រាយ និងជួយកែលម្អប្រវត្តិរូបបេក្ខជនរាប់ម៉ឺននាក់ក្នុងពេលតែមួយ។"
              : "We believe that top-tier career guidance shouldn't be gated by exorbitant mentorship prices. By leveraging advanced natural language models, we democratize elite resume optimization, providing instantaneous customized ATS checks and interactive coach simulations to student candidates everywhere."}
          </p>
        </div>

        {/* Pillars dashboard */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 text-center">
            <Users className="h-6 w-6 text-indigo-400 mx-auto mb-3" />
            <h4 className="text-xs font-bold text-white mb-1.5">{isKhmer ? "បង់រចនាសម្ព័ន្ធសមភាព" : "Equity First"}</h4>
            <p className="text-[10px] text-slate-400 leading-normal">
              Providing accessible tools to students and fresh graduates.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 text-center">
            <Shield className="h-6 w-6 text-blue-400 mx-auto mb-3" />
            <h4 className="text-xs font-bold text-white mb-1.5">{isKhmer ? "សុវត្ថិភាពខ្ពស់" : "Privacy Preserved"}</h4>
            <p className="text-[10px] text-slate-400 leading-normal">
              Candidate personal information is locked and evaluated safely.
            </p>
          </div>

          <div className="rounded-xl border border-slate-800/80 bg-slate-900/40 p-5 text-center">
            <TrendingUp className="h-6 w-6 text-emerald-400 mx-auto mb-3" />
            <h4 className="text-xs font-bold text-white mb-1.5">{isKhmer ? "ទិន្នន័យជាក់ស្តែង" : "Real Match Outcomes"}</h4>
            <p className="text-[10px] text-slate-400 leading-normal">
              Matching candidates only with verified recruiting agencies.
            </p>
          </div>
        </div>

        {/* Dynamic technology brief */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/20 p-6">
          <h3 className="text-sm font-bold text-slate-250 mb-3">{isKhmer ? "បច្ចេកវិទ្យាបញ្ចូលគ្នា" : "Unified Engineering Brief"}</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            Our software relies on **Gemini 3.5 Flash** models to parse resume strings, identify lexical densities, fix minor spelling/grammar elements, and generate cover letters dynamically. Our routing mechanisms align layout styles to classic professional guidelines so that output designs are immediately accepted by modern scanning setups.
          </p>
        </div>

      </div>

    </div>
  );
}
