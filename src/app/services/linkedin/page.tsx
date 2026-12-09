"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Search,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { getWhatsAppUrl } from "@/config/site";

const alignmentChecklist = [
  {
    title: "100% Resume & LinkedIn Date/Title Parity",
    detail:
      "Recruiters and US background check vendors flag mismatched job titles or internship dates. We align every entry word-for-word.",
  },
  {
    title: "Open-to-Work (Recruiters Only)",
    detail:
      "Configured quietly for verified LinkedIn Recruiter accounts without broadcasting the green banner if you prefer discretion.",
  },
  {
    title: "Top Skills Ranking & Endorsement Alignment",
    detail:
      "Re-ordered Skills section matching your target US job descriptions (e.g., SQL, Tableau, Financial Modeling, Supply Chain ERP).",
  },
  {
    title: "Featured Section Proof-of-Work",
    detail:
      "Curated Featured links showcasing your tailored resume summary, case studies, or analytics dashboards.",
  },
];

export default function LinkedinServicePage() {
  const [isOptimized, setIsOptimized] = useState(true);

  return (
    <main className="min-h-screen bg-background relative z-10 overflow-x-hidden pt-28 md:pt-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[600px] bg-indigo-900/10 blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 md:px-12 mb-20">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-12 mt-4 font-medium group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Services
        </Link>

        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse shadow-[0_0_10px_rgba(99,102,241,0.8)]" />
            <span className="text-xs font-mono text-zinc-300 tracking-widest uppercase">
              Step 03 · Recruiter Search & Parity
            </span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            LinkedIn Profile{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">
              Recruiter SEO
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed">
            We optimize your headline, About summary, experience bullets, and profile settings for US recruiter search filters—and ensure 100% date/title consistency with your resume.
          </p>
        </div>

        {/* Before & After Profile Reveal */}
        <div className="mb-24">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-3">
              Before vs. After Profile Positioning
            </h2>
            <p className="text-zinc-400">
              Toggle between an unindexed grad profile and a keyword-aligned US job-seeker profile.
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <div className="bg-zinc-900/50 p-1.5 rounded-full border border-white/10 grid grid-cols-2 w-full max-w-md">
              <button
                onClick={() => setIsOptimized(false)}
                className={`px-3 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all text-center ${
                  !isOptimized
                    ? "bg-zinc-800 text-white shadow-lg"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                Before Optimization
              </button>
              <button
                onClick={() => setIsOptimized(true)}
                className={`px-3 sm:px-6 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all text-center ${
                  isOptimized
                    ? "bg-indigo-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                    : "text-zinc-500 hover:text-zinc-300"
                }`}
              >
                After Optimization
              </button>
            </div>
          </div>

          <motion.div
            layout
            className={`relative bg-zinc-950/80 backdrop-blur-xl border ${
              isOptimized
                ? "border-indigo-500/50 shadow-[0_0_40px_rgba(99,102,241,0.15)]"
                : "border-white/10 shadow-xl"
            } rounded-3xl p-5 sm:p-8 overflow-hidden transition-colors duration-500 max-w-3xl mx-auto`}
          >
            {isOptimized && (
              <div className="absolute inset-0 bg-indigo-600/5 pointer-events-none" />
            )}

            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-6 pb-6 border-b border-white/10 relative z-10">
              <div
                className={`w-20 h-20 rounded-full flex items-center justify-center shrink-0 transition-all duration-500 ${
                  isOptimized
                    ? "bg-gradient-to-br from-indigo-500 to-purple-600 shadow-[0_0_20px_rgba(99,102,241,0.4)]"
                    : "bg-zinc-800"
                }`}
              >
                <UserCheck
                  className={`w-9 h-9 ${isOptimized ? "text-white" : "text-zinc-500"}`}
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3">
                  <div className="text-2xl font-bold text-white mb-1">Jordan Patel</div>
                  {isOptimized && <ShieldCheck className="w-5 h-5 text-indigo-400" />}
                </div>

                <motion.div
                  key={isOptimized ? "after-title" : "before-title"}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`text-base md:text-lg font-medium mb-2 ${
                    isOptimized ? "text-indigo-300" : "text-zinc-400"
                  }`}
                >
                  {isOptimized
                    ? "Business & Data Analyst | SQL, Tableau, Power BI, Financial Modeling | Process & KPI Reporting"
                    : "MS Business Analytics Student | Seeking Full-Time Opportunities"}
                </motion.div>

                <div className="text-sm text-zinc-500">
                  Chicago, IL · {isOptimized ? "Open to Work (Recruiters only)" : "Default settings"}
                </div>
              </div>
            </div>

            <div className="space-y-4 relative z-10 min-h-[110px]">
              <div className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest mb-2">
                About
              </div>
              <motion.div
                key={isOptimized ? "after-about" : "before-about"}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-zinc-300 text-sm leading-relaxed"
              >
                {isOptimized ? (
                  <p>
                    Business & Data Analyst experienced in turning messy operational datasets into executive KPI dashboards using{" "}
                    <strong>SQL, Excel, Tableau, and Power BI</strong>. Partnered across finance and operations teams during internships to cut weekly reporting turnaround by 40% and identify 14% funnel drop-off.
                  </p>
                ) : (
                  <p>
                    I am a recent graduate passionate about analytics and business. Looking for entry-level analyst roles where I can learn and contribute to a great team.
                  </p>
                )}
              </motion.div>
            </div>

            {isOptimized && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="mt-6 pt-6 border-t border-white/10"
              >
                <div className="text-xs font-mono font-bold text-zinc-500 uppercase tracking-widest mb-3">
                  Recruiter-Indexed Skills
                </div>
                <div className="flex flex-wrap gap-2 font-mono text-xs">
                  {[
                    "SQL",
                    "Tableau",
                    "Power BI",
                    "Financial Modeling",
                    "Excel (PivotTables)",
                    "BRD / Requirements",
                    "KPI Reporting",
                  ].map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 rounded-lg"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>

        {/* Recruiter Boolean Search View */}
        <div className="mb-24 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-3xl font-bold text-white mb-5">
              How US Recruiters Filter You
            </h3>
            <p className="text-zinc-400 leading-relaxed mb-6">
              Recruiters run Boolean searches in LinkedIn Recruiter by exact job title, tools, and location. If your headline only says &quot;MS Grad Seeking Opportunities,&quot; you don&apos;t appear in search results—and if your dates differ from your resume, background verification stalls.
            </p>
            <div className="bg-[#1D2226] border border-white/10 rounded-xl shadow-2xl overflow-hidden font-sans">
              <div className="bg-black px-3 sm:px-4 py-3 flex items-center gap-3 border-b border-white/10">
                <div className="w-7 h-7 bg-blue-600 rounded flex items-center justify-center font-bold text-white text-xs shrink-0">
                  in
                </div>
                <div className="flex-1 min-w-0 bg-white/10 rounded px-3 py-1.5 flex items-center">
                  <Search className="w-4 h-4 text-white/50 mr-2 shrink-0" />
                  <span className="text-white/80 text-[11px] sm:text-xs font-mono break-words min-w-0">
                    &quot;Business Analyst&quot; AND (&quot;SQL&quot; OR &quot;Tableau&quot;)
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="text-white font-semibold text-sm">Jordan Patel</div>
                <div className="text-zinc-300 text-xs mt-1">
                  <span className="bg-indigo-500/30 text-indigo-200 px-1 rounded">
                    Business & Data Analyst
                  </span>{" "}
                  |{" "}
                  <span className="bg-indigo-500/30 text-indigo-200 px-1 rounded">SQL</span>,{" "}
                  <span className="bg-indigo-500/30 text-indigo-200 px-1 rounded">Tableau</span>,
                  Power BI
                </div>
                <div className="text-zinc-500 text-xs mt-1.5">
                  Dates & titles matched 100% to Master Resume
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {alignmentChecklist.map((item) => (
              <div
                key={item.title}
                className="bg-zinc-950 border border-white/10 rounded-2xl p-5 flex gap-4 items-start"
              >
                <CheckCircle2 className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-white font-semibold text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-zinc-900/50 border border-white/10 rounded-3xl p-6 sm:p-10 md:p-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Align Your LinkedIn With Your Resume?
          </h2>
          <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
            LinkedIn Recruiter SEO is included in every Starter, Accelerator, and Intensive Sprint package.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={getWhatsAppUrl(
                "Hi, I'd like to book a Free 15-Min Call for LinkedIn Recruiter SEO."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-2xl transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)]"
            >
              <Calendar className="w-5 h-5" />
              Book Free 15-Min Call
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl transition-all"
            >
              View Sprint Packages
            </Link>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
