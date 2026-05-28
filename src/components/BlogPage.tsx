import React, { useState } from "react";
import { Search, BookOpen, Clock, ArrowRight, Shield, Award, Sparkles } from "lucide-react";

interface BlogPageProps {
  lang: "English" | "Khmer";
}

export default function BlogPage({ lang }: BlogPageProps) {
  const isKhmer = lang === "Khmer";

  // Mock static blog articles
  const articles = [
    {
      id: 1,
      title: isKhmer 
        ? "របៀបរៀបចំប្រវត្តិរូបសង្ខេប CV ឱ្យឆ្លងផុតប្រព័ន្ធស្កេន ATS ក្នុងឆ្នាំ ២០២៦"
        : "How to Align Your Resume for Modern Corporate ATS Systems in 2026",
      desc: isKhmer 
        ? "ស្វែងយល់គន្លឹះសំខាន់ៗដែលភ្នាក់ងារជ្រើសរើសបុគ្គលិកប្រើប្រាស់ដើម្បីស្វែងរកពាក្យគន្លឹះមុននឹងហៅអ្នកសម្ភាសន៏ផ្ទាល់។"
        : "Learn density formulas, standard structural layouts and keyword placements preferred by recruitment software algorithms.",
      readTime: "5 min read",
      category: isKhmer ? "គន្លឹះ CV" : "ATS Optimisation",
      date: "May 22, 2026",
      img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=350&auto=format&fit=crop&q=80"
    },
    {
      id: 2,
      title: isKhmer
        ? "ការបង្កើតទំនុកចិត្តចំពោះមុខងារសម្ភាសន៍របស់ AI (STAR Formula)"
        : "Mastering the STAR Formula for Technical Engineering Screenings",
      desc: isKhmer
        ? "របៀបប្រើប្រាស់ Situation, Task, Action, and Result ដើម្បីឆ្លើយតបសំណួរបច្ចេកទេស និងទទួលបានពិន្ទុខ្ពស់បំផុត។"
        : "A complete walkthrough of Situation, Task, Action, and Result formats with custom tech examples that HR managers love.",
      readTime: "7 min read",
      category: isKhmer ? "មគ្គុទ្ទេសក៍ការងារ" : "Interview Excellence",
      date: "May 25, 2026",
      img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=350&auto=format&fit=crop&q=80"
    }
  ];

  const [activeTab, setActiveTab] = useState<"all" | "career" | "tech">("all");

  return (
    <div id="blog-workspace" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 text-left">
      
      {/* Title block */}
      <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-4 border-b border-slate-900 pb-8 mb-12">
        <div className="max-w-xl">
          <span className="text-[10px] font-mono text-blue-400 border border-blue-500/20 bg-blue-500/10 rounded px-2 py-0.5 uppercase tracking-wider font-semibold">
            EDITORIAL LIBRARY
          </span>
          <h2 className="text-3xl font-extrabold text-white sm:text-4xl mt-2">
            {isKhmer ? "បណ្ណាល័យគំនិតអាជីព និងបច្ចេកវិទ្យា" : "Career Growth & AI Intelligence"}
          </h2>
          <p className="mt-2 text-xs text-slate-400 leading-relaxed">
            {isKhmer 
              ? "អត្ថបទ មគ្គុទ្ទេសក៍ និងរបាយការណ៍បច្ចេកវិទ្យាអំពីការវិវត្តន៍នៃការជ្រើសរើសបុគ្គលិករបស់ក្រុមហ៊ុនក្នុងតំបន់ និងអន្តរជាតិ។"
              : "Discover tactical guidelines, structural frameworks, and quantitative methods to scale user invitation rates."}
          </p>
        </div>

        {/* Quick Search mockup */}
        <div className="relative w-full md:w-64">
          <input
            id="blog-search"
            type="text"
            className="w-full rounded bg-slate-900/60 border border-slate-800 py-1.5 pl-8 pr-2.5 text-xs text-white"
            placeholder="Search resources..."
          />
          <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-slate-500" />
        </div>
      </div>

      {/* Articles Grid loop layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {articles.map((art) => (
          <div
            key={art.id}
            className="group rounded-2xl border border-slate-805 bg-slate-900/40 overflow-hidden hover:border-slate-700 transition duration-300 flex flex-col justify-between"
          >
            <div>
              <img
                src={art.img}
                alt={art.title}
                className="h-48 w-full object-cover group-hover:scale-[1.02] transition duration-500 grayscale group-hover:grayscale-0"
              />

              <div className="p-5 space-y-3">
                <div className="flex items-center gap-2 text-[10px] text-slate-500 font-mono">
                  <span className="text-blue-450 font-bold uppercase">{art.category}</span>
                  <span>&bull;</span>
                  <span>{art.date}</span>
                </div>

                <h3 className="text-sm sm:text-base font-bold text-white group-hover:text-blue-400 transition-colors">
                  {art.title}
                </h3>

                <p className="text-xs text-slate-450 leading-relaxed">
                  {art.desc}
                </p>
              </div>
            </div>

            <div className="px-5 pb-5 pt-3 border-t border-slate-950/40 flex items-center justify-between text-xs text-slate-450">
              <span className="font-mono text-[10px]">{art.readTime}</span>
              
              <span className="text-blue-400 font-bold group-hover:translate-x-1 transition duration-200 cursor-pointer flex items-center gap-1">
                <span>{isKhmer ? "អានអត្ថបទពេញ" : "Read Full Digest"}</span>
                <ArrowRight className="h-3 w-3" />
              </span>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}
