"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileCheck2,
  FileSpreadsheet,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { MagneticButton } from "./MagneticButton";
import { CAL_BOOKING_URL } from "@/config/site";

const heroTrackerRows = [
  {
    company: "GridCore Energy",
    role: "Electrical Engineer",
    portal: "Workday",
    status: "Applied",
  },
  {
    company: "Summit Civil & Build",
    role: "Construction Engineer",
    portal: "Greenhouse",
    status: "Applied",
  },
  {
    company: "Apex Manufacturing",
    role: "Mechanical Engineer",
    portal: "Lever",
    status: "Screen Invite",
  },
  {
    company: "CloudScale Systems",
    role: "CS / IT Systems Analyst",
    portal: "iCIMS",
    status: "Applied",
  },
];

export function Hero() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden pt-28 sm:pt-36 lg:pt-44 pb-12 lg:pb-24 flex flex-col items-center justify-center">
      <div className="absolute top-0 w-full max-w-3xl h-[460px] bg-primary-600/15 blur-[130px] rounded-full pointer-events-none -translate-y-1/2 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-12 relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        {/* Left Column: Balanced Typography & Clear Spacing Below Navbar */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-6 text-left flex flex-col items-start relative z-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono uppercase tracking-widest mb-6 backdrop-blur-md">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            US Grads · OPT · Early Career
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] xl:text-[3.25rem] font-bold tracking-tight text-white mb-5 leading-[1.12]">
            Stop Spending 20 Hours a Week on Workday.{" "}
            <span className="block mt-1 text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              We Tailor & Apply For You.
            </span>
          </h1>

          <p className="text-base md:text-lg text-zinc-400 mb-6 max-w-lg leading-relaxed font-light">
            Role-specific ATS resumes (PDF + .docx), LinkedIn SEO, and human-submitted US job applications—tracked live every day.
          </p>

          <div className="flex flex-wrap items-center gap-2 mb-7">
            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-500 mr-1">
              Tracks:
            </span>
            {["Electrical", "Construction", "Mechanical", "CS / IT", "Business & Data"].map(
              (track) => (
                <span
                  key={track}
                  className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-primary-500/10 text-primary-300 border border-primary-500/25"
                >
                  {track}
                </span>
              )
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-3.5 mb-8 w-full sm:w-auto">
            <MagneticButton
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-primary-600 hover:bg-primary-500 text-white font-semibold text-sm rounded-2xl transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] w-full sm:w-auto"
            >
              <Calendar className="w-4 h-4" />
              <span>Book a Free 15-Min Audit</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </MagneticButton>

            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-white/5 hover:bg-white/10 text-zinc-200 hover:text-white font-semibold text-sm rounded-2xl transition-all border border-white/10 hover:border-white/20 w-full sm:w-auto"
            >
              View Packages
            </Link>
          </div>

          <div className="flex flex-wrap gap-2.5 text-xs font-mono text-zinc-300">
            {[
              "100% Manual (No Bots)",
              "PDF + Editable .docx",
              "Live Daily Tracker",
            ].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                {pill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Single Unified Sprint Visual Card */}
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.1, ease: "easeOut" }}
          className="lg:col-span-6 w-full relative z-20"
        >
          <div className="bg-zinc-950/95 border border-white/10 rounded-3xl overflow-hidden shadow-[0_20px_70px_rgba(0,0,0,0.65)] backdrop-blur-xl">
            {/* Top Window Bar */}
            <div className="px-5 py-3.5 bg-zinc-900/90 border-b border-white/10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-7 h-7 rounded-lg bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center shrink-0">
                  <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-white truncate">
                    Active Client Sprint · Live Tracker
                  </div>
                  <div className="text-[11px] text-zinc-400 font-mono truncate">
                    Updated daily · 24/7 Google Sheet access
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-[10px] font-mono uppercase tracking-wider shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                No Bots
              </span>
            </div>

            {/* Visual ATS Match Strip */}
            <div className="px-5 py-4 border-b border-white/10 bg-black/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <FileCheck2 className="w-4 h-4 text-primary-400 shrink-0" />
                <span className="text-xs font-medium text-zinc-200">
                  JD-Tailored Resume Attached
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-[11px] font-mono text-zinc-400">ATS Score:</span>
                <div className="w-24 h-2 rounded-full bg-zinc-800 overflow-hidden">
                  <div className="h-full w-[94%] bg-gradient-to-r from-primary-500 to-emerald-400 rounded-full" />
                </div>
                <span className="text-xs font-mono font-bold text-emerald-400">96%</span>
              </div>
            </div>

            {/* Clean 4-Row Tracker Table (Mobile Stacked + Desktop Columns) */}
            <div className="overflow-hidden">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-black/60 border-b border-white/10 text-[10px] font-mono uppercase tracking-wider text-zinc-400">
                    <th className="py-2.5 px-4 font-medium">
                      <span className="sm:hidden">Company &amp; Role</span>
                      <span className="hidden sm:inline">Company</span>
                    </th>
                    <th className="py-2.5 px-3 font-medium hidden sm:table-cell">Role</th>
                    <th className="py-2.5 px-3 font-medium hidden sm:table-cell">Portal</th>
                    <th className="py-2.5 px-4 font-medium text-right">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-xs">
                  {heroTrackerRows.map((row) => (
                    <tr key={row.company} className="hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 px-4 text-zinc-200 font-medium">
                        <div>{row.company}</div>
                        <div className="sm:hidden text-[11px] font-normal text-zinc-400 mt-0.5">
                          {row.role} · {row.portal}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-zinc-300 hidden sm:table-cell">
                        {row.role}
                      </td>
                      <td className="py-3 px-3 hidden sm:table-cell whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded bg-white/5 border border-white/10 text-zinc-300 font-mono text-[10px]">
                          {row.portal}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap align-top sm:align-middle">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${row.status === "Screen Invite"
                              ? "bg-primary-500/15 text-primary-300 border-primary-500/30"
                              : "bg-emerald-500/15 text-emerald-400 border-emerald-500/30"
                            }`}
                        >
                          <CheckCircle2 className="w-3 h-3" />
                          {row.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Bottom Summary Strip */}
            <div className="px-3 sm:px-5 py-3.5 bg-zinc-900/60 border-t border-white/10 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-[11px] sm:text-xs font-bold text-white">50–70 / wk</div>
                <div className="text-[9px] sm:text-[10px] font-mono text-zinc-500 uppercase">Tailored Apps</div>
              </div>
              <div className="border-x border-white/10 px-1">
                <div className="text-[11px] sm:text-xs font-bold text-white">PDF + .docx</div>
                <div className="text-[9px] sm:text-[10px] font-mono text-zinc-500 uppercase">Role Resumes</div>
              </div>
              <div>
                <div className="text-[11px] sm:text-xs font-bold text-emerald-400">15–20 hrs</div>
                <div className="text-[9px] sm:text-[10px] font-mono text-zinc-500 uppercase">Saved Weekly</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
