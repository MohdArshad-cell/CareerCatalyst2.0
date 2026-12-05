"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Sparkles,
} from "lucide-react";
import Link from "next/link";
import { CAL_BOOKING_URL } from "@/config/site";

export function MiniATSLeadMagnet() {
  const [inputText, setInputText] = useState("");
  const [status, setStatus] = useState<"idle" | "scanning" | "done">("idle");
  const [scanStep, setScanStep] = useState(0);

  const mockSteps = [
    "Analyzing JD alignment & verb strength...",
    "Identifying missing measurable outcomes...",
    "Injecting role-specific keywords...",
    "Structuring for Workday & Greenhouse parsing...",
    "Finalizing impact bullet...",
  ];

  const handleOptimize = () => {
    if (!inputText.trim()) return;
    setStatus("scanning");
    setScanStep(0);

    mockSteps.forEach((_, idx) => {
      setTimeout(() => {
        setScanStep(idx + 1);
        if (idx === mockSteps.length - 1) {
          setTimeout(() => setStatus("done"), 500);
        }
      }, (idx + 1) * 600);
    });
  };

  return (
    <section
      id="audit"
      className="py-24 relative overflow-hidden bg-black border-y border-white/5"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 tracking-tight">
            Preview How We{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              Rewrite Resume Bullets
            </span>
          </h2>
          <p className="text-base md:text-lg text-zinc-400 max-w-2xl mx-auto">
            Paste a generic internship or job bullet below to see how we convert passive duties into JD-aligned, metric-driven US resume impact.
          </p>
        </div>

        <div className="bg-zinc-950/70 backdrop-blur-xl border border-white/10 p-6 md:p-10 rounded-3xl shadow-2xl">
          <AnimatePresence mode="wait">
            {status === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col gap-6"
              >
                <div className="relative">
                  <textarea
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="e.g., Helped the operations team with weekly Excel spreadsheets and tracked vendor orders..."
                    className="w-full bg-black/60 border border-white/10 rounded-2xl p-6 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/50 transition-all resize-none min-h-[120px]"
                  />
                  <div className="absolute bottom-4 right-4 text-xs font-mono text-zinc-600">
                    {inputText.length} chars
                  </div>
                </div>

                <button
                  onClick={handleOptimize}
                  disabled={!inputText.trim()}
                  className="w-full py-4 bg-primary-600 hover:bg-primary-500 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(99,102,241,0.2)] disabled:shadow-none uppercase tracking-widest text-sm"
                >
                  <Sparkles className="w-5 h-5" />
                  Preview Impact Rewrite
                </button>
              </motion.div>
            )}

            {status === "scanning" && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                className="bg-black border border-zinc-800 rounded-2xl p-6 h-[200px] flex flex-col justify-center"
              >
                <div className="font-mono text-xs text-zinc-500 mb-4 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-primary-500 animate-pulse" />
                  REWRITING_FOR_ATS...
                </div>
                <div className="space-y-2">
                  {mockSteps.slice(0, scanStep).map((step, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="font-mono text-xs md:text-sm text-emerald-400 flex items-center gap-2"
                    >
                      <ChevronRight className="w-4 h-4 shrink-0" />
                      {step}
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}

            {status === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col gap-8"
              >
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-black/50 border border-red-900/40 rounded-2xl p-6 relative">
                    <div className="inline-block mb-3 bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest">
                      Before (Passive Duty)
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed">
                      &quot;{inputText}&quot;
                    </p>
                  </div>

                  <div className="bg-emerald-950/20 border border-emerald-900/50 rounded-2xl p-6 relative shadow-[0_0_30px_rgba(16,185,129,0.1)]">
                    <div className="inline-flex items-center gap-1.5 mb-3 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Sample Rewrite (JD-Aligned)
                    </div>
                    <p className="text-zinc-200 text-sm font-medium leading-relaxed">
                      &quot;Automated weekly KPI reporting across 140+ supplier orders using Excel (PivotTables) & SQL, reducing manual prep time by 35% and flagging stockout risks early.&quot;
                    </p>
                  </div>
                </div>

                <div className="w-full h-px bg-white/10" />

                <div className="bg-primary-950/30 border border-primary-900/50 rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      Want us to rewrite your full resume & apply for you?
                    </h3>
                    <p className="text-zinc-400 text-sm max-w-md">
                      Get 1–3 role-specific resumes (PDF + .docx) plus 50–400 manually submitted applications tracked daily.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
                    <a
                      href={CAL_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary-600 hover:bg-primary-500 text-white font-bold text-sm rounded-xl transition-all whitespace-nowrap"
                    >
                      <Calendar className="w-4 h-4" />
                      Book Free 15-Min Call
                    </a>
                    <Link
                      href="/pricing"
                      className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-semibold text-sm rounded-xl transition-all whitespace-nowrap"
                    >
                      View Pricing
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setStatus("idle");
                    setInputText("");
                    setScanStep(0);
                  }}
                  className="text-zinc-500 hover:text-white text-sm transition-colors text-center font-mono"
                >
                  [ Try another bullet point ]
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
