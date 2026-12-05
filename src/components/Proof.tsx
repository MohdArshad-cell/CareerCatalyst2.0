"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, FileSpreadsheet, Search, ShieldCheck, Zap } from "lucide-react";
import { TrackerPreview } from "./TrackerPreview";

const roleExamples = [
  {
    id: "business",
    label: "Business Analyst",
    before:
      "Created weekly reports for management and helped gather requirements from different teams.",
    after:
      "Partnered with 4 cross-functional teams to document BRDs & automate Tableau KPI reporting, reducing weekly reporting turnaround by 40%.",
    keywords: ["BRD / Requirements", "Tableau", "SQL", "Stakeholder Alignment"],
  },
  {
    id: "data",
    label: "Data Analyst",
    before:
      "Analyzed customer datasets in Python and SQL and built dashboards for the marketing team.",
    after:
      "Built automated SQL & Power BI attribution pipelines across 120K+ customer records, identifying 14% drop-off in onboarding funnel.",
    keywords: ["SQL", "Power BI", "Python", "Funnel Analytics"],
  },
  {
    id: "finance",
    label: "Financial Analyst",
    before:
      "Assisted with monthly variance reports, budgeting spreadsheets, and financial forecasting.",
    after:
      "Owned monthly OPEX variance analysis ($4.2M budget) in Excel & SAP, flagging cost overruns early and improving forecast accuracy by 9%.",
    keywords: ["FP&A", "Variance Analysis", "Excel Modeling", "SAP"],
  },
  {
    id: "supply",
    label: "Supply Chain Analyst",
    before:
      "Tracked vendor shipments and helped manage inventory levels across regional warehouses.",
    after:
      "Audited lead times across 18 tier-1 suppliers and optimized safety-stock thresholds, cutting stockouts by 22% across 3 US distribution hubs.",
    keywords: ["Inventory Optimization", "ERP / SAP", "Lead-Time Analysis", "KPIs"],
  },
];

const linkedinChecks = [
  { label: "Target Title & Boolean Keywords in Headline", status: "Indexed" },
  { label: "100% Date & Title Match With Master Resume", status: "Verified" },
  { label: "Open-to-Work (Recruiters Only) + Top 10 Skills", status: "Configured" },
];

export function Proof() {
  const [activeRole, setActiveRole] = useState(roleExamples[0].id);
  const currentExample =
    roleExamples.find((role) => role.id === activeRole) ?? roleExamples[0];

  return (
    <section
      id="proof"
      className="py-24 md:py-32 bg-black border-y border-white/5 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f2e_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f2e_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono uppercase tracking-widest mb-8 backdrop-blur-md"
          >
            <Zap className="w-4 h-4 text-accent-400" />
            Real Deliverables Preview
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6"
          >
            See Exactly What We{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              Build & Track.
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Role-specific resumes across US Business, Data, Finance, Supply Chain, and Tech—paired with full visibility on every application submitted.
          </motion.p>
        </div>

        <div className="space-y-24 lg:space-y-32">
          {/* 1. Multi-Role US Grad Bullet Rewrite */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">
                1. Role-Specific ATS Resumes (PDF + .docx)
              </h3>
              <p className="text-lg text-zinc-400 mb-6 font-light leading-relaxed">
                We turn vague internship and academic bullets into quantified business impact—delivered as ATS-tested single-column PDFs and editable Word (.docx) files that US staffing agencies ask for.
              </p>

              {/* Role Switcher */}
              <div className="flex flex-wrap gap-2">
                {roleExamples.map((role) => (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setActiveRole(role.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                      activeRole === role.id
                        ? "bg-primary-600 text-white border-primary-500 shadow-[0_0_20px_rgba(99,102,241,0.35)]"
                        : "bg-white/5 text-zinc-400 border-white/10 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {role.label}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative"
            >
              <div className="bg-white/5 border border-red-500/30 rounded-t-3xl p-7 relative overflow-hidden backdrop-blur-md">
                <div className="absolute top-0 right-0 px-4 py-1.5 bg-red-500/20 text-red-400 text-xs font-bold rounded-bl-2xl border-b border-l border-red-500/30">
                  BEFORE ({currentExample.label})
                </div>
                <p className="text-zinc-400 font-mono text-sm leading-relaxed mt-3">
                  &quot;{currentExample.before}&quot;
                </p>
              </div>

              <div className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-zinc-950 rounded-full border border-white/15 flex items-center justify-center z-10 shadow-xl">
                <ArrowRight className="w-5 h-5 text-white rotate-90 lg:rotate-0" />
              </div>

              <div className="bg-primary-900/20 border border-primary-500/40 rounded-b-3xl p-7 relative overflow-hidden backdrop-blur-md shadow-[0_20px_60px_rgba(99,102,241,0.18)]">
                <div className="absolute top-0 right-0 px-4 py-1.5 bg-primary-500/20 text-primary-300 text-xs font-bold rounded-bl-2xl border-b border-l border-primary-500/40">
                  AFTER (JD-Tailored Impact)
                </div>
                <p className="text-white font-mono text-sm leading-relaxed mt-3 mb-4">
                  &quot;{currentExample.after}&quot;
                </p>
                <div className="flex flex-wrap gap-2 pt-3 border-t border-white/10">
                  {currentExample.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-300 border border-emerald-500/25"
                    >
                      {kw}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>

          {/* 2. LinkedIn Recruiter SEO & Resume Alignment */}
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:order-2"
            >
              <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">
                2. LinkedIn Recruiter SEO & Alignment
              </h3>
              <p className="text-lg text-zinc-400 mb-6 font-light leading-relaxed">
                US recruiters search LinkedIn using exact job titles and skill filters—and check whether your LinkedIn dates match your resume. We align both 100% so nothing triggers a red flag.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-zinc-950/70 backdrop-blur-xl border border-white/10 rounded-3xl p-8 lg:order-1 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 mb-6 pb-5 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 bg-indigo-500/15 rounded-2xl flex items-center justify-center border border-indigo-500/30">
                    <Search className="w-5 h-5 text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-white font-bold text-base">
                      Recruiter Search Optimization
                    </div>
                    <div className="text-xs text-zinc-400 font-mono">
                      Headline · About · Skills · Date Parity
                    </div>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-mono text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-full">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified
                </span>
              </div>

              <div className="bg-black/60 border border-white/10 rounded-2xl p-5 mb-5">
                <div className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mb-1.5">
                  Optimized Headline Example
                </div>
                <p className="text-sm text-indigo-300 font-medium leading-relaxed">
                  Business & Data Analyst | SQL, Tableau, Power BI, Financial Modeling | Process Automation & KPI Reporting
                </p>
              </div>

              <div className="space-y-3">
                {linkedinChecks.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between gap-3 bg-white/[0.03] border border-white/5 rounded-xl px-4 py-3"
                  >
                    <div className="flex items-center gap-2.5 text-sm text-zinc-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{item.label}</span>
                    </div>
                    <span className="text-[11px] font-mono text-emerald-400 shrink-0">
                      {item.status}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* 3. Live Google Sheet Application Tracker */}
          <div className="space-y-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-3">
                  <FileSpreadsheet className="w-4 h-4" />
                  Full Daily Transparency
                </div>
                <h3 className="text-3xl font-bold text-white mb-3 tracking-tight">
                  3. Live Google Sheet Application Tracker
                </h3>
                <p className="text-lg text-zinc-400 font-light leading-relaxed">
                  No guessing where your resume went. You get 24/7 access to a shared tracker logging every company, role, portal, job link, date applied, and tailored resume version used.
                </p>
              </div>
              <div className="text-xs font-mono text-zinc-400 bg-white/5 border border-white/10 px-4 py-2.5 rounded-xl shrink-0">
                Sample Anonymized Client Sheet
              </div>
            </div>

            <TrackerPreview />
          </div>
        </div>
      </div>
    </section>
  );
}
