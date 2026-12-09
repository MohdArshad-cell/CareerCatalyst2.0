"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  CreditCard,
  PlusCircle,
  ShieldAlert,
  ShieldCheck,
  Tag,
} from "lucide-react";
import Link from "next/link";
import { TiltCard } from "./TiltCard";
import { ACCEPTED_PAYMENT_METHODS, getWhatsAppUrl } from "@/config/site";

const sprintTiers = [
  {
    name: "Starter Sprint",
    badge: null,
    price: "$149",
    billingNote: "one-time",
    bestFor: "Testing the service or a light job search",
    timeline: "~1 Week",
    highlighted: false,
    rows: [
      { label: "ATS Resumes", value: "1 Master Resume (PDF + .docx)" },
      { label: "LinkedIn Revamp", value: "Complete Profile Optimization" },
      { label: "Tailored Applications", value: "50 JD-Tailored Applications" },
      { label: "Tracking", value: "Live Google Sheet Tracker" },
      { label: "Timeline", value: "~1 Week" },
    ],
    cta: "Book Free 15-Min Call",
  },
  {
    name: "Job-Search Accelerator",
    badge: "Most Popular",
    price: "$349",
    billingNote: "50% upfront, 50% mid-way",
    bestFor: "Final-year & OPT students (Main Seller)",
    timeline: "~3–4 Weeks (~50–60 apps/week)",
    highlighted: true,
    rows: [
      { label: "ATS Resumes", value: "2 Role-Specific Resumes (PDF + .docx)" },
      { label: "LinkedIn Revamp", value: "Complete Profile Optimization" },
      { label: "Tailored Applications", value: "200 JD-Tailored Applications" },
      { label: "Tracking", value: "Live Tracker + Weekly Email Summary" },
      { label: "Timeline", value: "~3–4 Weeks (~50–60 apps/week)" },
    ],
    cta: "Book Free 15-Min Call",
  },
  {
    name: "Intensive Full-Sprint",
    badge: null,
    price: "$549",
    billingNote: "50% upfront, 50% mid-way",
    bestFor: "Urgent visa / OPT clock students",
    timeline: "~5–6 Weeks (~70 apps/week)",
    highlighted: false,
    rows: [
      { label: "ATS Resumes", value: "3 Role-Specific Resumes (PDF + .docx)" },
      { label: "LinkedIn Revamp", value: "Complete Profile + Recruiter Outreach Scripts" },
      { label: "Tailored Applications", value: "400 JD-Tailored Applications" },
      { label: "Tracking", value: "Priority Daily Tracker + Bi-weekly 15-min Call" },
      { label: "Timeline", value: "~5–6 Weeks (~70 apps/week)" },
    ],
    cta: "Book Free 15-Min Call",
  },
];

const addOns = [
  {
    name: "Custom Web / Case-Study Portfolio",
    price: "+$99",
    href: "/services/portfolio",
  },
  {
    name: "Extra 100 Tailored Applications",
    price: "+$129",
    href: null,
  },
  {
    name: "Additional Role-Specific Resume",
    price: "+$39",
    href: "/services/resume",
  },
];

export function Pricing() {
  return (
    <section
      id="pricing"
      className="py-16 md:py-28 relative overflow-hidden flex flex-col items-center"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary-900/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-16 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono uppercase tracking-widest mb-6 backdrop-blur-md"
          >
            <Tag className="w-4 h-4 text-primary-400" />
            Sprint Packages
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6"
          >
            Transparent{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              US Sprint Pricing
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light"
          >
            Built for US grads and OPT candidates who want high-volume, human-submitted applications with zero guesswork—and 50/50 split payments on multi-week sprints.
          </motion.p>
        </div>

        {/* 3 Sprint Cards */}
        <div
          className="grid lg:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto items-stretch relative mb-12 sm:mb-14 lg:[perspective:2000px]"
        >
          {sprintTiers.map((tier, index) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="h-full flex flex-col"
            >
              <TiltCard
                className={`group relative rounded-3xl p-6 sm:p-8 md:p-9 backdrop-blur-xl transition-all duration-300 h-full flex flex-col ${
                  tier.highlighted
                    ? "border border-primary-500/60 bg-gradient-to-b from-primary-950/40 to-zinc-950 shadow-[0_0_50px_rgba(99,102,241,0.22)] z-10"
                    : "bg-zinc-950/70 border border-white/10 hover:border-white/20 shadow-2xl"
                }`}
              >
                <div className="relative z-10 flex flex-col h-full">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4 min-h-[28px]">
                    <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">
                      {tier.timeline}
                    </span>
                    {tier.badge && (
                      <span className="bg-primary-500/20 text-primary-300 border border-primary-500/40 px-3 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <h2 className="text-2xl font-bold text-white mb-2">{tier.name}</h2>
                  <p className="text-zinc-400 text-sm mb-6 font-light md:min-h-[40px]">
                    <strong className="text-zinc-200 font-medium">Best for:</strong>{" "}
                    {tier.bestFor}
                  </p>

                  <div className="mb-2 flex items-baseline gap-2.5">
                    <span className="text-5xl font-bold text-white tracking-tight">
                      {tier.price}
                    </span>
                  </div>
                  <div className="mb-7 text-xs font-mono text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-3 py-1 rounded-lg w-fit">
                    {tier.billingNote}
                  </div>

                  <ul className="space-y-4 mb-8 flex-grow border-t border-white/10 pt-6">
                    {tier.rows.map((row) => (
                      <li key={row.label} className="flex gap-3 items-start">
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            tier.highlighted ? "text-primary-400" : "text-emerald-400"
                          }`}
                        />
                        <div className="text-sm">
                          <span className="text-zinc-400 block text-xs font-mono uppercase tracking-wider">
                            {row.label}
                          </span>
                          <span className="text-zinc-100 font-medium leading-snug">
                            {row.value}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={getWhatsAppUrl(
                      `Hi, I'd like to book a Free 15-Min Call for the ${tier.name} (${tier.price}) sprint.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full mt-auto py-4 px-5 rounded-2xl font-semibold transition-all flex items-center justify-center gap-2 text-sm ${
                      tier.highlighted
                        ? "bg-primary-600 hover:bg-primary-500 text-white shadow-[0_0_30px_rgba(99,102,241,0.3)]"
                        : "bg-white/5 hover:bg-white/10 text-white border border-white/10 hover:border-white/20"
                    }`}
                  >
                    <Calendar className="w-4 h-4" />
                    {tier.cta}
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* 1. À La Carte Add-Ons Strip */}
        <div className="max-w-6xl mx-auto mb-8">
          <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5 text-sm font-semibold text-white shrink-0">
              <PlusCircle className="w-5 h-5 text-accent-400" />
              <span>À La Carte Add-Ons:</span>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3">
              {addOns.map((addon) =>
                addon.href ? (
                  <Link
                    key={addon.name}
                    href={addon.href}
                    className="inline-flex items-center justify-between sm:justify-start gap-2 px-4 py-2.5 sm:py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs sm:text-sm text-zinc-200 transition-colors"
                  >
                    <span>{addon.name}:</span>
                    <strong className="text-emerald-400 font-mono shrink-0">{addon.price}</strong>
                  </Link>
                ) : (
                  <div
                    key={addon.name}
                    className="inline-flex items-center justify-between sm:justify-start gap-2 px-4 py-2.5 sm:py-2 rounded-xl bg-white/5 border border-white/10 text-xs sm:text-sm text-zinc-200"
                  >
                    <span>{addon.name}:</span>
                    <strong className="text-emerald-400 font-mono shrink-0">{addon.price}</strong>
                  </div>
                )
              )}
            </div>
          </div>
        </div>

        {/* 2. Payment & Trust Box + 3. No-BS Scope Clarity */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {/* Payment & Trust Box */}
          <div className="bg-emerald-950/20 border border-emerald-500/25 rounded-2xl p-5 sm:p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-emerald-400 mb-3">
                <ShieldCheck className="w-4 h-4" />
                Payment & Trust Guarantee
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                50 / 50 Milestone Split on $349 & $549 Sprints
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed mb-6">
                Pay <strong>50% to start</strong>, and pay the remaining{" "}
                <strong>50% only after half your applications are live in your tracker</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
              <span className="inline-flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                <CreditCard className="w-4 h-4 text-emerald-400" />
                Accepted Methods:
              </span>
              {ACCEPTED_PAYMENT_METHODS.map((method) => (
                <span
                  key={method}
                  className="px-3 py-1 rounded-lg bg-white/5 border border-white/10 text-white font-semibold text-xs"
                >
                  {method}
                </span>
              ))}
            </div>
          </div>

          {/* No-BS Scope Clarity */}
          <div className="bg-zinc-950/80 border border-white/10 rounded-2xl p-5 sm:p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                <ShieldAlert className="w-4 h-4 text-primary-400" />
                No-BS Scope Clarity
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                What We Guarantee (and What We Don&apos;t)
              </h3>
              <p className="text-sm text-zinc-300 leading-relaxed">
                We guarantee manual, JD-tailored applications, ATS-compliant formatting, and 15–20 hours saved every week. Because hiring decisions depend on market demand and interview performance, we do not guarantee job offers.
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-white/10 text-xs font-mono text-zinc-400">
              Questions before starting? Book a free 15-min audit first—zero pressure.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
