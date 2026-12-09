"use client";

import { motion } from "framer-motion";
import { Calendar, FileCheck2, FileSpreadsheet, Workflow } from "lucide-react";

const steps = [
  {
    num: "01",
    badge: "15-Min Call",
    icon: Calendar,
    title: "Role & Target Setup",
    description: "Lock in target US roles, locations, and OPT/visa preferences.",
  },
  {
    num: "02",
    badge: "48h Delivery",
    icon: FileCheck2,
    title: "Resumes + LinkedIn",
    description: "Receive PDF + .docx Master Resumes and full LinkedIn alignment.",
  },
  {
    num: "03",
    badge: "50–70 Apps/Wk",
    icon: FileSpreadsheet,
    title: "Manual Applying + Tracker",
    description: "Human-submitted Workday/Greenhouse apps logged daily in your sheet.",
  },
];

export function Process() {
  return (
    <section
      id="sprint-process"
      className="py-14 md:py-20 bg-black border-y border-white/5 relative overflow-hidden flex flex-col items-center"
    >
      <div className="absolute top-[62%] left-0 w-full h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent hidden lg:block -translate-y-1/2" />

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono uppercase tracking-widest mb-5">
            <Workflow className="w-3.5 h-3.5 text-primary-400" />
            Weekly Execution
          </div>

          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4">
            How Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              Weekly Sprint Works
            </span>
          </h2>
          <p className="text-base md:text-lg text-zinc-400 font-light">
            You prep for interviews. We handle the daily portal grind.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6 relative">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-zinc-950/85 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-7 flex flex-col items-start hover:border-primary-500/35 transition-colors shadow-xl"
              >
                <div className="w-full flex items-center justify-between mb-6">
                  <div className="w-12 h-12 bg-primary-500/10 rounded-2xl flex items-center justify-center border border-primary-500/30">
                    <Icon className="w-6 h-6 text-primary-400" />
                  </div>
                  <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">
                    {step.num} · {step.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed font-light">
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
