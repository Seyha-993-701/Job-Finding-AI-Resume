import React from "react";
import { Check, Shield, Sparkles, Zap, Award } from "lucide-react";

interface PricingPageProps {
  lang: "English" | "Khmer";
  setCurrentPage: (page: string) => void;
}

export default function PricingPage({ lang, setCurrentPage }: PricingPageProps) {
  const isKhmer = lang === "Khmer";

  const plans = [
    {
      name: isKhmer ? "កញ្ចប់ស្វ័យសិក្សា (Starter)" : "Starter Dreamer",
      price: "$0",
      period: isKhmer ? "/រហូត" : "/month",
      desc: isKhmer ? "ល្អឥតខ្ចោះសម្រាប់អ្នកចង់សាកល្បងសមត្ថភាពពិន្ទុ ATS" : "Perfect for fresh graduates initiating resume scans.",
      features: isKhmer 
        ? [
            "បង្កើតប្រវត្តិរូបសង្ខេប CV បាន ១",
            "វិភាគពិន្ទុ ATS បឋម",
            "សំណួរគំរូសាមញ្ញ ចំនួន ៣",
            "ការគាំទ្រជាភាសាខ្មែរ និងអង់គ្លេស"
          ]
        : [
            "1 Professional CV Draft",
            "Basic ATS Gaps Analysis",
            "Default general interview questions",
            "Khmer & English rendering support"
          ],
      buttonText: isKhmer ? "ចាប់ផ្តើមដោយឥតគិតថ្លៃ" : "Get Started Free",
      isPopular: false,
    },
    {
      name: isKhmer ? "កញ្ចប់អាជីព (Pro Career)" : "Elite Candidate Pro",
      price: "$9.00",
      period: isKhmer ? "/ខែ" : "/month",
      desc: isKhmer ? "សម្រាប់អ្នកអាជីពចង់បានការបកប្រែ AI និងសំណើ Cover Letter" : "Supercharge recruitment success with executive AI models.",
      features: isKhmer 
        ? [
            "បង្កើត CV បានច្រើនឥតកំណត់",
            "វិភាគនិងការណែនាំកែសម្រួលលម្អិតពី AI",
            "ប្រព័ន្ធបង្កើត Cover Letter ដោយស្វ័យប្រវត្ត",
            "ហ្វឹកហាត់ Mock Interview សំឡេង និង feedback",
            "ការតាមដានការងារមិនកំណត់"
          ]
        : [
            "Unlimited Resume Drafting",
            "Premium real-time AI suggestions",
            "One-click tailored cover letters creator",
            "Interactive Voice Interview Coaching",
            "Premium priority advice chatbot integration"
          ],
      buttonText: isKhmer ? "ទិញថ្នាក់អាជីពឥឡូវនេះ" : "Upgrade to Pro",
      isPopular: true,
    },
    {
      name: isKhmer ? "កញ្ចប់អ្នកជ្រើសរើស (Recruiter HR)" : "Enterprise Recruitment",
      price: "$29.00",
      period: isKhmer ? "/ខែ" : "/month",
      desc: isKhmer ? "សម្រាប់ភ្នាក់ងារ HR ស្វែងរកបេក្ខជនលំដាប់ខ្ពស់" : "Enterprise suites for streamlined recruitment operations.",
      features: isKhmer 
        ? [
            "ផ្ទាំងបញ្ជាគ្របគ្រងបេក្ខជនរៀបរយ",
            "ស្វែងរកនិងតម្រងបេក្ខជនវៃឆ្លាត",
            "ការចាត់ចំណាត់ថ្នាក់ AI Ranking",
            "ការកំណត់កាលវិភាគសម្ភាសន៍",
            "ការគាំទ្រពិសេស ២៤/៧"
          ]
        : [
            "HR Recruiter Control Board access",
            "Advanced smart category filtering tools",
            "Dynamic AI ranking criteria analysis",
            "Enterprise Calendar planning",
            "Dedicated API keys configuration assistance"
          ],
      buttonText: isKhmer ? "ចុះឈ្មោះជាសហគ្រាស" : "Contact Sales",
      isPopular: false,
    }
  ];

  return (
    <div id="pricing-plans-workspace" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      
      {/* Title zone */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <span className="text-[10px] font-mono text-blue-400 border border-blue-500/20 bg-blue-500/10 rounded-full px-3 py-1 uppercase tracking-widest font-semibold">
          MEMBERSHIP OPTIONS
        </span>
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl mt-3">
          {isKhmer ? "ជ្រើសរើសផែនការសមស្របសម្រាប់អ្នក" : "Clear Premium SaaS Pricing"}
        </h2>
        <p className="mt-3 text-sm text-slate-400">
          {isKhmer 
            ? "មិនមានការលាក់បង់តម្លៃ ឬកាតព្វកិច្ចរារាំងធំៗឡើយ។ ជ្រើសរើសផែនការដែលស្របនឹងតម្រូវការរបស់អ្នកឥឡូវនេះ។"
            : "Flexible premium options. High ROI solutions to land outstanding job invitations quickly."}
        </p>
      </div>

      {/* Plans Loop */}
      <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
        {plans.map((plan, i) => (
          <div
            key={i}
            className={`rounded-3xl p-8 relative flex flex-col justify-between ${
              plan.isPopular
                ? "bg-gradient-to-b from-slate-900 to-blue-950/40 border-2 border-blue-600/60 shadow-2xl shadow-blue-500/10"
                : "bg-slate-900/40 border border-slate-805"
            }`}
          >
            {plan.isPopular && (
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-bold tracking-widest px-3 py-1 rounded-full uppercase flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 fill-white" /> Recommended
              </span>
            )}

            <div>
              <h4 className="text-sm font-bold text-white uppercase tracking-wider">{plan.name}</h4>
              <p className="mt-2 text-xs text-slate-450">{plan.desc}</p>
              
              <div className="my-6 flex items-baseline gap-1.5">
                <span className="text-4xl font-black text-white">{plan.price}</span>
                <span className="text-xs text-slate-500 font-mono">{plan.period}</span>
              </div>

              <div className="border-t border-slate-800 pt-5 space-y-3.5 text-left">
                {plan.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-300">
                    <Check className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              id={`pricing-select-${i}`}
              onClick={() => {
                if (i === 2) setCurrentPage("recruiter");
                else setCurrentPage("builder");
              }}
              className={`w-full mt-8 rounded-xl p-3 text-xs font-bold transition-all cursor-pointer ${
                plan.isPopular
                  ? "bg-blue-600 hover:bg-blue-500 text-white shadow-xl shadow-blue-600/30"
                  : "bg-slate-950 border border-slate-800 text-slate-300 hover:bg-slate-900 hover:text-white"
              }`}
            >
              {plan.buttonText}
            </button>

          </div>
        ))}
      </div>

    </div>
  );
}
