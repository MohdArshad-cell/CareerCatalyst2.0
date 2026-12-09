"use client";

import { motion } from "framer-motion";
import { Footer } from "@/components/Footer";
import {
  ArrowRight,
  Calendar,
  Clock,
  FileCheck2,
  FileSpreadsheet,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { CAL_BOOKING_URL, CONTACT_EMAIL } from "@/config/site";

const highlights = [
  { label: "Time Saved Weekly", value: "15–20 hrs", icon: Clock },
  { label: "Manual Portal Submissions", value: "100%", icon: ShieldCheck },
  { label: "Resume Deliverables", value: "PDF + .docx", icon: FileCheck2 },
  { label: "Live Google Sheet Tracker", value: "24/7", icon: FileSpreadsheet },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-background relative z-10 overflow-x-hidden pt-28 md:pt-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[600px] bg-primary-900/10 blur-[150px] rounded-full pointer-events-none z-0" />
      <div className="absolute top-40 right-[-10%] w-[500px] h-[500px] bg-accent-900/10 blur-[120px] rounded-full pointer-events-none z-0" />

      <section className="py-12 md:py-24 relative z-10 max-w-6xl mx-auto px-4 sm:px-6 md:px-12">
        {/* Header */}
        <div className="text-center max-w-4xl mx-auto mb-20 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono uppercase tracking-widest mb-8 backdrop-blur-md"
          >
            <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
            Why Career Catalyst Exists
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-8 leading-[1.1]"
          >
            Qualified US grads shouldn&apos;t burn{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
              20 hours a week
            </span>{" "}
            fighting{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              Workday forms.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto leading-relaxed font-light"
          >
            We help US university graduates, OPT/STEM-OPT candidates, and early-career professionals get their resumes ATS-ready, align their LinkedIn, and keep consistent, high-quality applications going out every week.
          </motion.p>
        </div>

        {/* Narrative Split */}
        <div className="grid md:grid-cols-2 gap-12 lg:gap-16 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative bg-black/60 border border-white/10 p-6 sm:p-8 md:p-10 rounded-3xl md:rounded-[2rem] backdrop-blur-xl">
              <div className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center border border-white/10 mb-6">
                <FileSpreadsheet className="w-6 h-6 text-primary-400" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-5">
                Why Good Candidates Burn Out
              </h2>
              <div className="space-y-4 text-zinc-400 leading-relaxed font-light text-base">
                <p>
                  Between classes, part-time work, networking, and interview prep, most US grads can only submit a handful of tailored applications a week.
                </p>
                <p>
                  Others try &quot;one-click&quot; bots that spam a generic PDF to irrelevant roles—or pay agencies that promise guaranteed jobs and vanish.
                </p>
                <p className="text-white font-medium">
                  You don&apos;t need magic promises. You need clean role-specific assets and disciplined weekly execution you can verify in real time.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="pl-6 border-l-2 border-primary-500/40">
              <h3 className="text-xl font-bold text-white mb-2">
                Built for Non-Tech & Tech Tracks Alike
              </h3>
              <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                Whether you&apos;re applying as a Business Analyst, Data Analyst, Financial Analyst, Supply Chain Analyst, or Software Engineer, we build separate Master Resumes in both ATS-tested PDF and editable Word (.docx).
              </p>
            </div>
            <div className="pl-6 border-l-2 border-accent-500/40">
              <h3 className="text-xl font-bold text-white mb-2">
                100% Manual & Tracked Daily
              </h3>
              <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                Every application is submitted manually on Workday, Greenhouse, Lever, iCIMS, or LinkedIn and logged in your shared Google Sheet with the job link and resume version used.
              </p>
            </div>
            <div className="pl-6 border-l-2 border-emerald-500/40">
              <h3 className="text-xl font-bold text-white mb-2">
                50/50 Milestone Payments
              </h3>
              <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                On our Accelerator ($349) and Intensive ($549) sprints, you pay 50% upfront and 50% only after half your applications are live in your tracker—zero blind trust required.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Grounded Highlights Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 mb-20 md:mb-24">
          {highlights.map((item, i) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-5 sm:p-7 flex flex-col items-center text-center"
              >
                <Icon className="w-7 h-7 text-primary-400 mb-4 sm:mb-5" />
                <div className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight mb-2">
                  {item.value}
                </div>
                <div className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                  {item.label}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="relative bg-gradient-to-br from-zinc-900 to-black border border-white/10 rounded-3xl md:rounded-[2.5rem] p-6 sm:p-10 md:p-16 text-center overflow-hidden shadow-2xl">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            Let&apos;s audit your current setup.
          </h2>
          <p className="text-lg text-zinc-400 mb-9 max-w-2xl mx-auto font-light">
            Book a free 15-minute call to review your resume, target roles, and sprint fit—or email us directly.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold text-base rounded-2xl transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] group"
            >
              <Calendar className="w-5 h-5" />
              Book Free 15-Min Call
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-base rounded-2xl transition-all"
            >
              <Mail className="w-5 h-5" />
              {CONTACT_EMAIL}
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
