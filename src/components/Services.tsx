"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  FileText,
  Layers,
  Search,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import { getWhatsAppUrl } from "@/config/site";

const coreSupportingServices = [
  {
    step: "Step 02",
    icon: FileText,
    title: "Role-Specific ATS Resumes",
    subtitle: "Multi-role targeting in PDF + Editable Word (.docx)",
    iconColor: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/25",
    href: "/services/resume",
    features: [
      {
        label: "Multi-Role Targeting",
        desc: "2–3 distinct Master Resumes built around your target tracks (e.g., Business Analyst + Financial/Operations Analyst).",
      },
      {
        label: "Impact Rewrite",
        desc: "College projects, internships, and coursework converted into quantified metrics and strong action verbs.",
      },
      {
        label: "Deliverables",
        desc: "ATS-tested single-column PDF plus an editable Word (.docx) file that US staffing agencies ask for.",
      },
    ],
  },
  {
    step: "Step 03",
    icon: Search,
    title: "LinkedIn Recruiter SEO",
    subtitle: "Search-indexed profile & 100% resume parity",
    iconColor: "text-indigo-400",
    bgColor: "bg-indigo-500/10",
    borderColor: "border-indigo-500/25",
    href: "/services/linkedin",
    features: [
      {
        label: "Headline & About Rewrite",
        desc: "Target job titles and domain keywords structured around how US recruiters filter candidates.",
      },
      {
        label: "Experience Alignment",
        desc: "100% date and title match between your resume and LinkedIn so background checks never raise flags.",
      },
      {
        label: "Profile Settings",
        desc: "Open-to-Work (Recruiters only), top Skills ranking, and Featured work setup.",
      },
    ],
  },
];

export function Services({ hideHeading = false }: { hideHeading?: boolean }) {
  return (
    <section
      id="services"
      className={`relative overflow-hidden bg-transparent ${
        hideHeading ? "py-10" : "py-24 md:py-32 bg-black"
      }`}
    >
      {!hideHeading && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] opacity-20 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-r from-primary-500/30 via-accent-500/30 to-emerald-500/30 blur-[100px] rounded-full mix-blend-screen" />
        </div>
      )}

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        {!hideHeading && (
          <div className="text-center max-w-3xl mx-auto mb-16">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs font-mono text-zinc-300 tracking-widest uppercase">
                3-Step System + 1 Optional Add-On
              </span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold mb-6 tracking-tight text-white"
            >
              Built Around{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
                Getting You Applied
              </span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-lg md:text-xl text-zinc-400 leading-relaxed font-light"
            >
              Your biggest bottleneck isn&apos;t writing a resume—it&apos;s spending 3 hours every day filling Workday and Greenhouse forms.
            </motion.p>
          </div>
        )}

        {/* Service 1: Hero Flagship Card — Done-For-You Tailored Job Applying */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <div className="relative rounded-3xl md:rounded-[2rem] bg-gradient-to-br from-primary-950/50 via-zinc-950 to-zinc-950 border border-primary-500/40 p-5 sm:p-8 md:p-12 shadow-[0_0_60px_rgba(99,102,241,0.18)] overflow-hidden">
            <div className="absolute top-0 right-0 w-72 h-72 bg-emerald-500/10 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <div className="flex flex-wrap items-center gap-3 mb-5">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-mono uppercase tracking-wider">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    Main Hero Service · Step 01
                  </span>
                </div>

                <div className="w-14 h-14 bg-primary-500/15 border border-primary-500/30 rounded-2xl flex items-center justify-center mb-6">
                  <Briefcase className="w-7 h-7 text-primary-400" />
                </div>

                <h3 className="text-3xl md:text-4xl font-bold text-white mb-4 tracking-tight">
                  Done-For-You Tailored Job Applying
                </h3>
                <p className="text-zinc-300 leading-relaxed mb-8 font-light">
                  Stop burning 15–20 hours a week copying and pasting your work history into Workday, Greenhouse, Lever, and iCIMS. Our team reviews every job description, tailors your resume keywords, and submits manually on your behalf.
                </p>

                <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
                  <Link
                    href="/services/job-applying"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary-600 hover:bg-primary-500 text-white font-semibold text-sm transition-all shadow-[0_0_25px_rgba(99,102,241,0.35)] w-full sm:w-auto"
                  >
                    See Full Applying Workflow
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-semibold text-sm transition-all w-full sm:w-auto"
                  >
                    Sprint Plans from $149
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-7 grid sm:grid-cols-1 gap-4">
                <div className="bg-black/50 border border-white/10 rounded-2xl p-5 flex gap-4 items-start">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-white font-semibold text-base mb-1">
                      No Spam Bots — 100% Human-Submitted
                    </h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      Every application is human-reviewed and manually submitted across Workday, Greenhouse, Lever, iCIMS, and LinkedIn—never risky browser auto-apply extensions.
                    </p>
                  </div>
                </div>

                <div className="bg-black/50 border border-white/10 rounded-2xl p-5 flex gap-4 items-start">
                  <CheckCircle2 className="w-5 h-5 text-primary-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-white font-semibold text-base mb-1">
                      JD-Based Resume Tailoring
                    </h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      We match each role&apos;s top job description keywords into your resume summary and skills before submitting—no blasting one generic PDF everywhere.
                    </p>
                  </div>
                </div>

                <div className="bg-black/50 border border-white/10 rounded-2xl p-5 flex gap-4 items-start">
                  <CheckCircle2 className="w-5 h-5 text-accent-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-white font-semibold text-base mb-1">
                      Live 24/7 Google Sheet Tracker
                    </h4>
                    <p className="text-sm text-zinc-400 leading-relaxed">
                      Full transparency in your shared sheet: Company Name, Job Title, Job Link, Date Applied, and exact Resume Version Used.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Service 2 & Service 3: Supporting Core Pillars */}
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {coreSupportingServices.map((service, index) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  href={service.href}
                  className="group relative rounded-3xl md:rounded-[2rem] bg-zinc-950 p-6 sm:p-8 md:p-10 flex flex-col h-full border border-white/10 hover:border-white/25 transition-all duration-300 shadow-xl"
                >
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 ${service.bgColor} ${service.borderColor} border rounded-2xl flex items-center justify-center`}
                      >
                        <Icon className={`w-6 h-6 ${service.iconColor}`} />
                      </div>
                      <span className="text-xs font-mono uppercase tracking-widest text-zinc-400">
                        {service.step}
                      </span>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center bg-white/5 group-hover:bg-white/10 transition-colors">
                      <ArrowUpRight className="w-4 h-4 text-white" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">
                    {service.title}
                  </h3>
                  <p className="text-sm text-zinc-400 mb-6">{service.subtitle}</p>

                  <ul className="space-y-4 mt-auto">
                    {service.features.map((feature) => (
                      <li key={feature.label} className="flex gap-3 items-start">
                        <CheckCircle2
                          className={`w-5 h-5 shrink-0 mt-0.5 ${service.iconColor}`}
                        />
                        <div>
                          <strong className="block text-zinc-200 text-sm mb-0.5">
                            {feature.label}
                          </strong>
                          <span className="text-zinc-400 text-sm leading-relaxed block">
                            {feature.desc}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-5 border-t border-white/10 flex items-center justify-between text-xs font-mono uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors">
                    <span>Explore {service.title}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Optional Add-On Card: Portfolio / Case-Study Site (+$99) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="rounded-2xl bg-zinc-950/90 border border-white/10 hover:border-emerald-500/35 p-5 sm:p-6 md:p-8 transition-colors flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0">
                <Layers className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="text-[11px] font-mono uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    Optional Add-On · +$99
                  </span>
                  <h3 className="text-xl font-bold text-white">
                    Portfolio / Case-Study Site
                  </h3>
                </div>
                <p className="text-sm text-zinc-400 max-w-3xl leading-relaxed">
                  <strong className="text-zinc-200">For Tech students:</strong> Deployed Next.js developer portfolio.{" "}
                  <strong className="text-zinc-200">For Non-Tech students:</strong> Clean Business & Analytics Case-Study showcase (Notion or web page highlighting your Excel, SQL, Tableau, or Finance projects).
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 shrink-0 w-full lg:w-auto">
              <Link
                href="/services/portfolio"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-sm font-semibold text-white transition-all w-full sm:w-auto"
              >
                View Add-On Details
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <a
                href={getWhatsAppUrl(
                  "Hi, I'd like to book a 15-Min Call about the Portfolio / Case-Study Site (+$99) add-on."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 border border-emerald-500/40 text-sm font-semibold text-emerald-300 hover:text-white transition-all w-full sm:w-auto"
              >
                Book 15-Min Call
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
