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
    "Scanning JD keywords...",
    "Adding measurable impact...",
    "Formatting for Workday ATS...",
  ];

  const handleOptimize = () => {
    if (!inputText.trim()) return;
    setStatus("scanning");
    setScanStep(0);

    mockSteps.forEach((_, idx) => {
      setTimeout(() => {
        setScanStep(idx + 1);
        if (idx === mockSteps.length - 1) {
          setTimeout(() => setStatus("done"), 450);
        }
      }, (idx + 1) * 550);
    });
  };

  return (
    <section
      id="audit"
      className="py-14 md:py-16 relative overflow-hidden bg-black border-y border-white/5"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">
            Test a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 to-accent-400">
              Resume Bullet
            </span>
          </h2>
          <p className="text-sm md:text-base text-zinc-400">
            See how we turn a generic task into ATS-ready impact.
          </p>
        </div>

        <div className="bg-zinc-950/75 backdrop-blur-xl border border-white/10 p-5 sm:p-6 md:p-8 rounded-3xl shadow-2xl">
          <AnimatePresence mode="wait">
            {status === "idle" && (
              <motion.div
                key="idle"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex flex-col sm:flex-row gap-4 items-stretch"
              >
                <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="e.g., Helped ops team with Excel reports and vendor tracking..."
                  className="flex-1 bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-sm text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:border-primary-500/50 transition-all"
                />
                <button
                  onClick={handleOptimize}
                  disabled={!inputText.trim()}
                  className="px-6 py-4 bg-primary-600 hover:bg-primary-500 disabled:bg-zinc-800 disabled:text-zinc-500 disabled:cursor-not-allowed text-white font-bold rounded-2xl transition-all flex items-center justify-center gap-2 text-xs uppercase tracking-widest shrink-0"
                >
                  <Sparkles className="w-4 h-4" />
                  Preview Rewrite
                </button>
              </motion.div>
            )}

            {status === "scanning" && (
              <motion.div
                key="scanning"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="bg-black border border-zinc-800 rounded-2xl p-5 flex flex-col justify-center space-y-2"
              >
                {mockSteps.slice(0, scanStep).map((step, idx) => (
                  <div
                    key={idx}
                    className="font-mono text-xs text-emerald-400 flex items-center gap-2"
                  >
                    <ChevronRight className="w-4 h-4 shrink-0" />
                    {step}
                  </div>
                ))}
              </motion.div>
            )}

            {status === "done" && (
              <motion.div
                key="done"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-5"
              >
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-black/50 border border-red-900/40 rounded-2xl p-5">
                    <span className="inline-block mb-2 bg-red-500/20 text-red-400 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase">
                      Before
                    </span>
                    <p className="text-zinc-400 text-xs md:text-sm">&quot;{inputText}&quot;</p>
                  </div>

                  <div className="bg-emerald-950/20 border border-emerald-900/50 rounded-2xl p-5">
                    <span className="inline-flex items-center gap-1 mb-2 bg-emerald-500/20 text-emerald-400 px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase">
                      <CheckCircle2 className="w-3 h-3" /> After (JD-Aligned)
                    </span>
                    <p className="text-zinc-100 text-xs md:text-sm font-medium leading-relaxed">
                      &quot;Automated weekly KPI reporting across 140+ supplier orders in Excel & SQL, cutting prep time by 35%.&quot;
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                  <button
                    onClick={() => {
                      setStatus("idle");
                      setInputText("");
                      setScanStep(0);
                    }}
                    className="text-zinc-500 hover:text-white text-xs font-mono transition-colors"
                  >
                    [ Try another ]
                  </button>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
                    <a
                      href={CAL_BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 px-5 py-3 sm:py-2.5 bg-primary-600 hover:bg-primary-500 text-white font-semibold text-xs rounded-xl transition-all w-full sm:w-auto"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Book Free 15-Min Call
                    </a>
                    <Link
                      href="/pricing"
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-3 sm:py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 font-semibold text-xs rounded-xl transition-all w-full sm:w-auto"
                    >
                      Packages <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
