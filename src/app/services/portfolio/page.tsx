"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  Calendar,
  CheckCircle2,
  Code2,
  FileSpreadsheet,
  Layers,
} from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/Footer";
import { getWhatsAppUrl } from "@/config/site";

export default function PortfolioServicePage() {
  const [track, setTrack] = useState<"business" | "tech">("business");

  return (
    <main className="min-h-screen bg-background relative z-10 overflow-x-hidden pt-28 md:pt-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[600px] bg-emerald-900/10 blur-[150px] rounded-full pointer-events-none z-0" />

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
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 backdrop-blur-md mb-8"
          >
            <Layers className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono text-emerald-300 tracking-widest uppercase">
              Optional Add-On · +$99
            </span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Portfolio &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">
              Case-Study Showcase
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed">
            Want a clean proof-of-work link on your resume and LinkedIn Featured section? Add a custom showcase built specifically for your field—available for both Non-Tech and Tech candidates.
          </p>
        </div>

        {/* Track Toggle: Non-Tech Business/Analytics vs Tech Next.js */}
        <div className="mb-20">
          <div className="flex justify-center mb-8">
            <div className="bg-zinc-900/70 p-1.5 rounded-2xl sm:rounded-full border border-white/10 flex flex-col sm:flex-row w-full sm:w-auto max-w-md sm:max-w-none gap-1 sm:gap-0">
              <button
                onClick={() => setTrack("business")}
                className={`px-4 sm:px-6 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition-all text-center ${
                  track === "business"
                    ? "bg-emerald-600 text-white shadow-[0_0_15px_rgba(16,185,129,0.4)]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Non-Tech / Business &amp; Analytics
              </button>
              <button
                onClick={() => setTrack("tech")}
                className={`px-4 sm:px-6 py-2.5 rounded-xl sm:rounded-full text-xs sm:text-sm font-semibold transition-all text-center ${
                  track === "tech"
                    ? "bg-primary-600 text-white shadow-[0_0_15px_rgba(99,102,241,0.4)]"
                    : "text-zinc-400 hover:text-white"
                }`}
              >
                Tech / Software Roles
              </button>
            </div>
          </div>

          <div className="bg-zinc-950/90 border border-white/10 rounded-3xl p-5 sm:p-8 md:p-10 shadow-2xl">
            {track === "business" ? (
              <div className="grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400">
                    <BarChart3 className="w-4 h-4" />
                    Business / Data / Finance / Supply Chain
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">
                    Business & Analytics Case-Study Site
                  </h2>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    Instead of burying your Excel models, SQL queries, or Tableau dashboards in Google Drive links, we structure 2–3 clean case studies on Notion or a fast web page that hiring managers can skim in 30 seconds.
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {[
                      "Executive problem → methodology → business impact layout",
                      "Embedded Tableau / Power BI / Excel model snapshots",
                      "Ready to link in LinkedIn Featured & job applications",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-6 bg-black/70 border border-white/10 rounded-2xl p-4 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-zinc-300">
                      <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                      Case Study Preview
                    </div>
                    <span className="text-[11px] font-mono text-emerald-400">
                      SQL · Tableau · Excel
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base mb-1">
                      Retail Inventory & Stockout Cost Model
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Analyzed 18 months of SKU-level demand across 3 distribution centers; proposed dynamic reorder points projected to reduce holding costs by 16%.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
                    {[
                      { k: "Tooling", v: "SQL + Excel" },
                      { k: "Visual", v: "Tableau KPI" },
                      { k: "Impact", v: "-16% Cost" },
                    ].map((m) => (
                      <div
                        key={m.k}
                        className="bg-white/5 border border-white/10 rounded-xl p-2.5 text-center"
                      >
                        <div className="text-[10px] font-mono text-zinc-500 uppercase">
                          {m.k}
                        </div>
                        <div className="text-xs font-semibold text-white mt-0.5">{m.v}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="grid md:grid-cols-12 gap-8 items-center">
                <div className="md:col-span-6 space-y-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary-400">
                    <Code2 className="w-4 h-4" />
                    Software / Engineering / Data Eng
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold text-white">
                    Deployed Next.js Developer Portfolio
                  </h2>
                  <p className="text-sm text-zinc-400 leading-relaxed">
                    For SWE and Data Engineering candidates, we build and deploy a clean Next.js + Tailwind CSS site with architecture breakdowns, live project links, and zero drag-and-drop template bloat.
                  </p>
                  <ul className="space-y-2.5 pt-2">
                    {[
                      "Next.js App Router + Tailwind CSS codebase you own",
                      "Architecture & measurable-impact project case studies",
                      "Deployed live on Vercel with custom domain guide",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-2.5 text-sm text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-primary-400 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="md:col-span-6 bg-black/70 border border-white/10 rounded-2xl p-4 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                    <span className="text-xs font-mono text-primary-300">
                      portfolio.yourdomain.com
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400">
                      Next.js · Deployed
                    </span>
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-base mb-1">
                      Real-Time Order Processing Pipeline
                    </h4>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Full-stack application with REST APIs, Redis caching, and automated CI/CD—presented with system diagrams and live demo links.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2">
                    {["Next.js", "TypeScript", "PostgreSQL", "Docker"].map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-mono px-2.5 py-1 rounded bg-primary-500/15 text-primary-300 border border-primary-500/25"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-zinc-900/50 border border-white/10 rounded-3xl p-6 sm:p-10 md:p-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono uppercase mb-4">
            Optional Add-On · +$99
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Add a Portfolio to Any Sprint Package
          </h2>
          <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
            Not sure whether you need a case-study page for your target roles? Ask on our free 15-minute call—we&apos;ll give you an honest recommendation.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={getWhatsAppUrl(
                "Hi, I'd like to book a Free 15-Min Call for the Portfolio / Case-Study Add-On (+$99)."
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
