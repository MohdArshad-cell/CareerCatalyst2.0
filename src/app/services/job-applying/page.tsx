"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ClipboardCheck,
  FileSearch,
  FileSpreadsheet,
  Send,
  ShieldCheck,
} from "lucide-react";
import { TrackerPreview } from "@/components/TrackerPreview";
import { Footer } from "@/components/Footer";
import { getWhatsAppUrl } from "@/config/site";

const workflowSteps = [
  {
    step: "01",
    icon: FileSearch,
    title: "JD Analysis & Role Filtering",
    description:
      "We collect your target job titles (e.g., Business Analyst, Data Analyst, Financial Analyst, Supply Chain), preferred US locations, and visa/OPT sponsorship preferences—then source active roles daily.",
  },
  {
    step: "02",
    icon: ClipboardCheck,
    title: "Per-Application Resume Tailoring",
    description:
      "Instead of spamming one generic PDF everywhere, we align your role-specific Master Resume with the top keywords and tools listed in that specific job description.",
  },
  {
    step: "03",
    icon: Send,
    title: "Manual Portal Submission (No Bots)",
    description:
      "A human specialist manually fills out Workday, Greenhouse, Lever, iCIMS, and LinkedIn applications—answering screening questions cleanly without risky auto-apply extensions.",
  },
  {
    step: "04",
    icon: FileSpreadsheet,
    title: "Daily Live Google Sheet Update",
    description:
      "Every single submission is logged in your shared Google Sheet with Company Name, Job Title, Job Link, Date Applied, and the exact Resume Version Used.",
  },
];

const portals = [
  { name: "Workday", detail: "Full account & multi-page form completion" },
  { name: "Greenhouse", detail: "Custom questions & tailored PDF/.docx upload" },
  { name: "Lever", detail: "Direct portal submissions & role matching" },
  { name: "iCIMS & Taleo", detail: "Legacy enterprise portals handled end-to-end" },
  { name: "LinkedIn", detail: "Targeted company-site & direct applications" },
];

export default function JobApplyingServicePage() {
  return (
    <main className="min-h-screen bg-background relative z-10 overflow-x-hidden pt-28 md:pt-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[600px] bg-primary-900/15 blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-12 mb-20">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-10 mt-4 font-medium group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Services
        </Link>

        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 mb-8"
          >
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-mono text-emerald-300 tracking-widest uppercase">
              Flagship Service · 100% Human-Submitted
            </span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
            Done-For-You{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              Tailored Job Applying
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed mb-10">
            Reclaim 15–20 hours every week. We analyze each job description, adjust your resume keywords, manually submit applications across Workday and Greenhouse, and log everything live in your Google Sheet.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={getWhatsAppUrl(
                "Hi, I'd like to book a Free 15-Min Call for Done-For-You Tailored Job Applying."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white font-semibold rounded-2xl transition-all shadow-[0_0_30px_rgba(99,102,241,0.35)]"
            >
              <Calendar className="w-4 h-4" />
              Book Free 15-Min Call
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-semibold rounded-2xl transition-all"
            >
              Compare Sprint Packages
            </Link>
          </div>
        </div>

        {/* 4-Step Workflow */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              How Every Application Gets Submitted
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              JD Analysis → Resume Tailoring → Manual Portal Submission → Daily Tracker Update
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {workflowSteps.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08 }}
                  className="bg-zinc-950/90 border border-white/10 rounded-3xl p-6 sm:p-8 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-2xl bg-primary-500/10 border border-primary-500/25 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-primary-400" />
                      </div>
                      <span className="text-xs font-mono text-zinc-500 uppercase tracking-widest">
                        Step {item.step}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                    <p className="text-sm text-zinc-400 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Supported Portals + No-Bots Guarantee */}
        <div className="grid lg:grid-cols-12 gap-8 mb-24 items-stretch">
          <div className="lg:col-span-7 bg-zinc-950/80 border border-white/10 rounded-3xl p-6 sm:p-8">
            <h3 className="text-2xl font-bold text-white mb-3">
              Portals We Handle Manually
            </h3>
            <p className="text-sm text-zinc-400 mb-6">
              Most automated extensions fail or break on multi-step enterprise ATS forms. Our team fills every required field carefully.
            </p>
            <div className="space-y-3">
              {portals.map((portal) => (
                <div
                  key={portal.name}
                  className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 bg-black/50 border border-white/5 rounded-xl px-4 py-3"
                >
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="text-sm font-semibold text-white">{portal.name}</span>
                  </div>
                  <span className="text-xs text-zinc-400 pl-7 sm:pl-0 sm:text-right">{portal.detail}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 bg-gradient-to-br from-emerald-950/30 to-zinc-950 border border-emerald-500/30 rounded-3xl p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-4">
                <ShieldCheck className="w-4 h-4" />
                Zero-Bot Policy
              </div>
              <h3 className="text-2xl font-bold text-white mb-4">
                Why Manual Matters
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed mb-4">
                Mass-apply bots blast unedited resumes to irrelevant jobs, trigger spam filters, and risk getting your LinkedIn or email flagged by recruiters.
              </p>
              <p className="text-sm text-zinc-400 leading-relaxed">
                With Career Catalyst, you stay in full control: we align on your target roles and sponsorship rules upfront, tailor for each JD, and update your sheet every day.
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-white/10 text-xs font-mono text-emerald-300">
              50–70 tailored apps/week depending on your sprint tier
            </div>
          </div>
        </div>

        {/* Live Tracker Preview */}
        <div className="mb-24">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-white mb-3">
              24/7 Live Google Sheet Tracker
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Every application shows up in your shared tracker with the company, job link, date applied, and resume version used.
            </p>
          </div>
          <TrackerPreview />
        </div>

        {/* Bottom CTA */}
        <div className="text-center bg-zinc-900/50 border border-white/10 rounded-3xl p-6 sm:p-10 md:p-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Ready to Stop Filling Workday Forms?
          </h2>
          <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
            Book a free 15-minute audit call. We&apos;ll review your current resume, align on your target US roles, and map out your application sprint.
          </p>
          <a
            href={getWhatsAppUrl(
              "Hi, I'd like to book a Free 15-Min Call for Done-For-You Tailored Job Applying."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 px-10 py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold text-base rounded-2xl transition-all shadow-[0_0_30px_rgba(99,102,241,0.35)]"
          >
            <Calendar className="w-5 h-5" />
            Book Free 15-Min Call
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </div>

      <Footer />
    </main>
  );
}

