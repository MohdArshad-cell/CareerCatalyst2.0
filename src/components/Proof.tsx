"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  FileSpreadsheet,
  Search,
  ShieldCheck,
  UserCheck,
  Zap,
} from "lucide-react";
import { TrackerPreview } from "./TrackerPreview";

const roleExamples = [
  {
    id: "business",
    label: "Business Analyst",
    before: "Created weekly reports and helped gather team requirements.",
    after:
      "Automated Tableau KPI reporting across 4 teams, cutting reporting time by 40%.",
    keywords: ["BRD", "Tableau", "SQL", "KPIs"],
  },
  {
    id: "data",
    label: "Data Analyst",
    before: "Analyzed customer datasets in Python and SQL for marketing.",
    after:
      "Built SQL & Power BI funnel pipelines across 120K+ records, spotting 14% drop-off.",
    keywords: ["SQL", "Power BI", "Python", "Analytics"],
  },
  {
    id: "finance",
    label: "Financial Analyst",
    before: "Assisted with monthly variance reports and Excel forecasting.",
    after:
      "Owned $4.2M OPEX variance tracking in Excel & SAP, lifting forecast accuracy 9%.",
    keywords: ["FP&A", "Variance", "Excel", "SAP"],
  },
  {
    id: "supply",
    label: "Supply Chain",
    before: "Tracked vendor shipments and helped manage warehouse stock.",
    after:
      "Audited 18 suppliers and reset safety-stock levels, cutting stockouts 22% across 3 hubs.",
    keywords: ["ERP", "Inventory", "Lead-Time", "Logistics"],
  },
];

export function Proof() {
  const [activeRole, setActiveRole] = useState(roleExamples[0].id);
  const currentExample =
    roleExamples.find((role) => role.id === activeRole) ?? roleExamples[0];

  return (
    <section
      id="proof"
      className="py-16 md:py-20 bg-black border-y border-white/5 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f24_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f24_1px,transparent_1px)] bg-[size:16px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-12 relative z-10 space-y-14 md:space-y-16">
        {/* Section Heading (Short & Scannable) */}
        <div className="text-center max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono uppercase tracking-widest mb-5">
            <Zap className="w-3.5 h-3.5 text-accent-400" />
            Inside Your Sprint
          </div>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            Real Assets.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              Full Transparency.
            </span>
          </h2>
          <p className="text-base md:text-lg text-zinc-400 font-light">
            Role-specific PDF + .docx resumes, recruiter-aligned LinkedIn, and daily live tracking.
          </p>
        </div>

        {/* Visual Grid 1: Actual Before/After Resume Visual + Role Switcher */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          {/* Left: Visual Side-by-Side Resume Images */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div className="relative rounded-2xl overflow-hidden border border-red-500/30 bg-zinc-950 aspect-[3/4] max-w-[280px] sm:max-w-none mx-auto w-full">
              <Image
                src="/bad_resume.webp"
                alt="Unformatted Generic Resume"
                fill
                className="object-cover object-top opacity-60 grayscale"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black via-black/80 to-transparent">
                <span className="inline-block text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30">
                  Before · Auto-Filtered
                </span>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-emerald-500/40 bg-zinc-950 aspect-[3/4] max-w-[280px] sm:max-w-none mx-auto w-full shadow-[0_0_40px_rgba(16,185,129,0.12)]">
              <Image
                src="/good_resume.webp"
                alt="ATS-Ready Single Column Resume"
                fill
                className="object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black via-black/80 to-transparent">
                <span className="inline-block text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/35">
                  After · PDF + .docx
                </span>
              </div>
            </div>
          </motion.div>

          {/* Right: Compact Interactive Role Switcher */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-6 space-y-5"
          >
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">
                1. Multi-Role ATS Resumes
              </h3>
              <p className="text-sm md:text-base text-zinc-400 font-light">
                Separate Master Resumes for each target track—delivered in PDF + editable Word (.docx).
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {roleExamples.map((role) => (
                <button
                  key={role.id}
                  type="button"
                  onClick={() => setActiveRole(role.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all border ${
                    activeRole === role.id
                      ? "bg-primary-600 text-white border-primary-500"
                      : "bg-white/5 text-zinc-400 border-white/10 hover:text-white"
                  }`}
                >
                  {role.label}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              <div className="bg-red-500/5 border border-red-500/25 rounded-2xl p-4 flex items-start gap-3">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-red-500/20 text-red-400 shrink-0 mt-0.5">
                  Before
                </span>
                <p className="text-xs md:text-sm text-zinc-400 font-mono leading-relaxed">
                  &quot;{currentExample.before}&quot;
                </p>
              </div>

              <div className="bg-emerald-500/5 border border-emerald-500/30 rounded-2xl p-4 space-y-3">
                <div className="flex items-start gap-3">
                  <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 shrink-0 mt-0.5">
                    After
                  </span>
                  <p className="text-xs md:text-sm text-white font-mono leading-relaxed">
                    &quot;{currentExample.after}&quot;
                  </p>
                </div>
                <div className="flex flex-wrap gap-1.5 pl-0 sm:pl-14">
                  {currentExample.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-zinc-300 border border-white/10"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Visual Grid 2: LinkedIn Visual Card + Compact Summary */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 lg:order-2 space-y-4">
            <h3 className="text-2xl md:text-3xl font-bold text-white">
              2. LinkedIn Recruiter SEO
            </h3>
            <p className="text-sm md:text-base text-zinc-400 font-light">
              Keyword-indexed headlines, top skills ranking, and 100% date/title match with your resume.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {[
                "100% Date Parity",
                "Open-to-Work (Recruiters)",
                "Top Skills Pinned",
              ].map((tag) => (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full bg-indigo-500/10 text-indigo-300 border border-indigo-500/25"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 lg:order-1 bg-zinc-950/90 border border-white/10 rounded-3xl p-5 sm:p-6 shadow-2xl">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-4 border-b border-white/10">
              <div className="flex items-center gap-3 min-w-0 flex-1">
                <div className="w-11 h-11 rounded-full bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center shrink-0">
                  <UserCheck className="w-5 h-5 text-indigo-300" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-white flex items-center gap-2">
                    Jordan Patel
                    <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  </div>
                  <div className="text-xs text-indigo-300 break-words">
                    Business &amp; Data Analyst | SQL, Tableau, Power BI, Financial Modeling
                  </div>
                </div>
              </div>
              <span className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-mono uppercase px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                <Search className="w-3 h-3" />
                Recruiter Indexed
              </span>
            </div>

            <div className="grid sm:grid-cols-3 gap-3 text-xs">
              {[
                { label: "Headline", val: "Keyword Ranked" },
                { label: "Dates & Titles", val: "100% Resume Match" },
                { label: "Visibility", val: "Recruiters Only" },
              ].map((box) => (
                <div
                  key={box.label}
                  className="bg-black/60 border border-white/5 rounded-xl p-3 flex items-center justify-between sm:block"
                >
                  <div className="text-[10px] font-mono uppercase text-zinc-500">
                    {box.label}
                  </div>
                  <div className="text-zinc-200 font-semibold sm:mt-1 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    {box.val}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Visual 3: Full Live Google Sheet Tracker */}
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-2">
                <FileSpreadsheet className="w-4 h-4" />
                Daily Transparency
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-white">
                3. Live Google Sheet Application Tracker
              </h3>
            </div>
            <span className="text-xs font-mono text-zinc-400">
              Every job link, date & tailored resume logged
            </span>
          </div>

          <TrackerPreview />
        </div>
      </div>
    </section>
  );
}
