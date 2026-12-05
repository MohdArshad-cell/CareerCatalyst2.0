"use client";

import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { CheckCircle2, ArrowRight, Calendar, FileCheck, ShieldCheck } from "lucide-react";
import Link from "next/link";
import { MagneticButton } from "./MagneticButton";
import { TrackerPreview } from "./TrackerPreview";
import { CAL_BOOKING_URL } from "@/config/site";

export function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const previewX = useTransform(springX, [-1, 1], ["0.8%", "-0.8%"]);
  const previewY = useTransform(springY, [-1, 1], ["0.8%", "-0.8%"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (shouldReduceMotion) return;
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    mouseX.set((clientX / innerWidth) * 2 - 1);
    mouseY.set((clientY / innerHeight) * 2 - 1);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-28 flex flex-col items-center justify-center"
    >
      <div className="absolute top-0 w-full max-w-3xl h-[500px] bg-primary-600/15 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-12 gap-12 lg:gap-12 items-center">
        {/* Left Column: Copy & CTAs */}
        <motion.div
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="lg:col-span-6 text-left flex flex-col items-start relative z-20 pt-4"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono uppercase tracking-widest mb-6 backdrop-blur-md">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            For US Grads, OPT & Early-Career Pros
          </div>

          <h1 className="text-4xl md:text-5xl xl:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
            Stop Spending 20 Hours a Week on Workday.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              We Tailor & Apply For You.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-zinc-400 mb-8 max-w-xl leading-relaxed font-light">
            Whether you&apos;re targeting Business, Data, Finance, Supply Chain, or Tech roles in the US—we build role-specific ATS resumes (PDF + .docx), optimize your LinkedIn, and manually submit JD-tailored applications tracked live every day.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-8 w-full sm:w-auto">
            <MagneticButton
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-primary-600 hover:bg-primary-500 text-white font-semibold text-sm rounded-2xl transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:shadow-[0_0_45px_rgba(99,102,241,0.5)] w-full sm:w-auto"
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

          <div className="flex flex-wrap gap-x-6 gap-y-3 text-xs sm:text-sm font-mono text-zinc-400">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>100% Human-Submitted (No Bots)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>ATS PDF + Editable .docx</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Live Google Sheet Tracker</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column: Before/After Resume + Live Application Tracker Preview */}
        <motion.div
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: shouldReduceMotion ? 0 : 0.15, ease: "easeOut" }}
          style={shouldReduceMotion ? {} : { x: previewX, y: previewY }}
          className="lg:col-span-6 w-full flex flex-col gap-4 relative z-20"
        >
          {/* Compact Before / After Resume Card */}
          <div className="bg-zinc-950/90 border border-white/10 rounded-2xl p-5 shadow-2xl backdrop-blur-xl">
            <div className="flex items-center justify-between gap-2 mb-4 pb-3 border-b border-white/10">
              <div className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-primary-400" />
                <span className="text-xs font-semibold text-white">
                  JD-Tailored Resume Rewrite (Business / Data / Finance)
                </span>
              </div>
              <span className="text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary-500/15 text-primary-300 border border-primary-500/30">
                PDF + .docx
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div className="bg-red-500/5 border border-red-500/20 rounded-xl p-3.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-red-400 mb-1.5">
                  Before (Generic)
                </div>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  &quot;Helped the operations team with Excel reports and tracked weekly inventory numbers.&quot;
                </p>
              </div>

              <div className="bg-emerald-500/5 border border-emerald-500/25 rounded-xl p-3.5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 mb-1.5">
                  After (JD-Aligned Impact)
                </div>
                <p className="text-xs text-zinc-200 leading-relaxed">
                  &quot;Automated weekly KPI dashboards in SQL & Excel across 14 SKUs, cutting stockout variance by 18% and saving 6 hrs/week.&quot;
                </p>
              </div>
            </div>
          </div>

          {/* Live Google Sheet Application Tracker Preview */}
          <TrackerPreview compact />
        </motion.div>
      </div>
    </section>
  );
}
