import React, { useState } from "react";
import { Mail, Shield, Sparkles, Send, CheckCircle2, Phone, MapPin } from "lucide-react";

interface ContactPageProps {
  lang: "English" | "Khmer";
}

export default function ContactPage({ lang }: ContactPageProps) {
  const isKhmer = lang === "Khmer";

  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formSubject, setFormSubject] = useState("Sponsorship & Recruiter Alliance");
  const [formMessage, setFormMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div id="contact-us-workspace" className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 text-left">
      
      {/* Header section */}
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
          {isKhmer ? "ទាក់ទងមកក្រុមការងាររបស់យើង" : "Establish Strategic Alignment"}
        </h2>
        <p className="mt-3 text-sm text-slate-400">
          {isKhmer 
            ? "មានសំណួរអំពីបច្ចេកវិទ្យា AI ឬចង់ចុះឈ្មោះជាម្ចាស់ក្រុមហ៊ុនជ្រើសរើសបុគ្គលិក? ផ្ញើសារមកយើងឥឡូវនេះ។"
            : "Connect with our platform team. Get details regarding ATS accuracy and customized API setups."}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Contact credentials sidebar */}
        <div className="md:col-span-5 space-y-4">
          <div className="rounded-2xl border border-slate-805 bg-slate-900/40 p-6 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-widest text-indigo-400">CV MATCH HQ</h3>
            
            <div className="space-y-4 text-xs text-slate-300">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4.5 w-4.5 text-blue-400 shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-white">Phnom Penh Gateway</p>
                  <p className="text-slate-400 mt-1">Russian Federation Blvd (110), Phnom Penh, Cambodia</p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-blue-400 shrink-0" />
                <span>support@cvmatch.ai</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-blue-400 shrink-0" />
                <span>+855 23 888 999</span>
              </div>
            </div>

            <div className="border-t border-slate-800 pt-4 text-[10px] text-slate-500 font-mono">
              Working Hours: Mon - Fri (8:00 AM - 5:00 PM UTC+7)
            </div>
          </div>
        </div>

        {/* Form area */}
        <div className="md:col-span-7">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6 sm:p-8">
            {submitted ? (
              <div className="text-center py-10 space-y-4 animate-in fade-in duration-350">
                <div className="h-12 w-12 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-lg font-bold text-white">{isKhmer ? "សាររបស់អ្នកបានផ្ញើរួចហើយ!" : "Strategic Message Received!"}</h3>
                <p className="text-xs text-slate-400 leading-relaxed max-w-sm mx-auto">
                  {isKhmer 
                    ? "អរគុណសម្រាប់ការទាក់ទងមកកាន់យើងខ្ញុំ។ ពួកយើងនឹងឆ្លើយតបទៅកាន់អ្នកវិញទោះបីជាក្នុងរយៈពេល ២៤ម៉ោង។"
                    : "Our system engineers have logged this ticket safely. One of our support representatives will follow up shortly."}
                </p>
                <button
                  id="reset-contact-btn"
                  onClick={() => setSubmitted(false)}
                  className="rounded-lg bg-slate-950 hover:bg-slate-900 border border-slate-800 px-4 py-2 text-xs font-semibold text-slate-300 transition"
                >
                  Send another inquiry
                </button>
              </div>
            ) : (
              <form id="contact-support-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">{isKhmer ? "ឈ្មោះរបស់អ្នក" : "Full Name"}</label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:outline-none"
                      placeholder="Samnang"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">{isKhmer ? "អ៊ីមែល" : "Email Address"}</label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formEmail}
                      onChange={(e) => setFormEmail(e.target.value)}
                      className="w-full rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-xs text-white focus:outline-none"
                      placeholder="your.id@domain.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">Subject Topic</label>
                  <select
                    id="contact-subject"
                    value={formSubject}
                    onChange={(e) => setFormSubject(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 p-2.5 text-xs text-slate-300 focus:outline-none cursor-pointer"
                  >
                    <option value="Sponsorship & Recruiter Alliance">Sponsorship & Recruiter Alliance</option>
                    <option value="ATS Integration calibrate inquiry">ATS Integration Calibration Inquiry</option>
                    <option value="Enterprise pricing tier query">Enterprise pricing tier query</option>
                    <option value="Regular account technical assist">Account Technical Support Help</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">{isKhmer ? "សារលម្អិត" : "Inquiry message detail"}</label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formMessage}
                    onChange={(e) => setFormMessage(e.target.value)}
                    className="w-full rounded-lg border border-slate-800 bg-slate-950 p-3 text-xs text-white focus:outline-none leading-relaxed"
                    placeholder="Provide specific parameters, target CV scores or partner timelines..."
                  />
                </div>

                <button
                  id="contact-submit"
                  type="submit"
                  className="w-full flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 p-3.5 text-xs font-bold text-white shadow-xl cursor-pointer transition"
                >
                  <Send className="h-3.5 w-3.5 text-blue-200" />
                  <span>{isKhmer ? "បញ្ជូនសារឥឡូវនេះ" : "Submit strategic inquiry"}</span>
                </button>
              </form>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
