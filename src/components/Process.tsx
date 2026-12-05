"use client";

import { motion } from "framer-motion";
import { Calendar, FileCheck2, FileSpreadsheet, Workflow } from "lucide-react";

const steps = [
  {
    icon: Calendar,
    title: "1. 15-Min Audit & Role Targeting",
    description: (
      <>
        We review your background, lock in your{" "}
        <span className="text-white font-semibold bg-white/10 px-1.5 py-0.5 rounded">
          target US roles & visa preferences
        </span>
        , and map out your weekly application quota.
      </>
    ),
  },
  {
    icon: FileCheck2,
    title: "2. Role-Specific Resumes & LinkedIn",
    description: (
      <>
        Within 48 hours we deliver your ATS-tested{" "}
        <span className="text-primary-400 font-semibold bg-primary-400/10 px-1.5 py-0.5 rounded border border-primary-400/20">
          PDF + Editable Word (.docx)
        </span>{" "}
        resumes and align your LinkedIn dates, titles, and keywords 100%.
      </>
    ),
  },
  {
    icon: FileSpreadsheet,
    title: "3. Weekly Applying & Live Tracker",
    description: (
      <>
        Every week our team manually submits{" "}
        <span className="text-accent-400 font-semibold bg-accent-400/10 px-1.5 py-0.5 rounded border border-accent-400/20">
          50–70 JD-tailored applications
        </span>{" "}
        across Workday, Greenhouse, and Lever—logged live in your Google Sheet.
      </>
    ),
  },
];

export function Process() {
  return (
    <section
      id="sprint-process"
      className="py-24 md:py-32 bg-black border-y border-white/5 relative overflow-hidden flex flex-col items-center"
    >
      <div className="absolute top-[60%] left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent hidden lg:block -translate-y-1/2" />

      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-20 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono uppercase tracking-widest mb-8 backdrop-blur-md"
          >
            <Workflow className="w-4 h-4 text-primary-400" />
            Weekly Execution
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
          >
            How Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              Weekly Sprint Works
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto leading-relaxed font-light"
          >
            You focus on networking and interview prep—we handle the daily Workday grind with full transparency.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 lg:gap-10 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15 }}
                className="group relative bg-zinc-950/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10 text-center hover:-translate-y-2 transition-all duration-300 shadow-2xl"
              >
                <div className="w-20 h-20 mx-auto bg-black rounded-2xl flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(99,102,241,0.18)] border border-primary-500/30">
                  <Icon className="w-9 h-9 text-primary-400" />
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                  {step.title}
                </h3>
                <p className="text-zinc-400 leading-relaxed font-light text-sm md:text-base">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
