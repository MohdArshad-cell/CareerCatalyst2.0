"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { ArrowRight, Calendar, CheckCircle2, FileCheck2, ShieldCheck } from "lucide-react";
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

  const previewX = useTransform(springX, [-1, 1], ["0.6%", "-0.6%"]);
  const previewY = useTransform(springY, [-1, 1], ["0.6%", "-0.6%"]);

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
      className="relative overflow-hidden pt-28 pb-12 lg:pt-36 lg:pb-16 flex flex-col items-center justify-center"
    >
      <div className="absolute top-0 w-full max-w-3xl h-[460px] bg-primary-600/15 blur-[120px] rounded-full pointer-events-none -translate-y-1/2 left-1/2 -translate-x-1/2" />

      <div className="max-w-7xl w-full mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Column: Short, High-Impact Copy */}
        <motion.div
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="lg:col-span-6 text-left flex flex-col items-start relative z-20"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono uppercase tracking-widest mb-5 backdrop-blur-md">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            US Grads · OPT · Early Career
          </div>

          <h1 className="text-4xl md:text-5xl xl:text-[3.4rem] font-bold tracking-tight text-white mb-5 leading-[1.08]">
            Stop Spending 20 Hours a Week on Workday.{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              We Tailor & Apply For You.
            </span>
          </h1>

          <p className="text-base md:text-lg text-zinc-400 mb-7 max-w-lg leading-relaxed font-light">
            ATS resumes (PDF + .docx), LinkedIn SEO, and human-submitted US job applications—logged daily in your live sheet.
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5 mb-7 w-full sm:w-auto">
            <MagneticButton
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-primary-600 hover:bg-primary-500 text-white font-semibold text-sm rounded-2xl transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] w-full sm:w-auto"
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

          <div className="flex flex-wrap gap-3 text-xs font-mono text-zinc-300">
            {[
              "100% Manual (No Bots)",
              "PDF + Editable .docx",
              "Live Daily Tracker",
            ].map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10"
              >
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                {pill}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Visual Resume Mockup + Clean Zero-Scroll Tracker */}
        <motion.div
          initial={{ opacity: 0, x: shouldReduceMotion ? 0 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.1, ease: "easeOut" }}
          style={shouldReduceMotion ? {} : { x: previewX, y: previewY }}
          className="lg:col-span-6 w-full flex flex-col gap-4 relative z-20"
        >
          {/* Visual Resume Before/After Frame */}
          <div className="relative rounded-2xl overflow-hidden border border-white/10 bg-zinc-950/90 shadow-2xl">
            <div className="px-4 py-2.5 bg-zinc-900/90 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-semibold text-white">
                <FileCheck2 className="w-4 h-4 text-primary-400" />
                <span>ATS Resume Overhaul</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-red-500/15 text-red-400 border border-red-500/25">
                  12% Generic
                </span>
                <ArrowRight className="w-3 h-3 text-zinc-500" />
                <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                  96% ATS Match
                </span>
              </div>
            </div>

            <div className="relative h-44 sm:h-52 w-full overflow-hidden">
              <Image
                src="/hero-mockup.webp"
                alt="Before and After ATS Resume Transformation"
                fill
                className="object-cover object-top opacity-90"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[11px] font-mono">
                <span className="px-2.5 py-1 rounded-md bg-black/75 border border-white/10 text-zinc-300">
                  Business · Data · Finance · Ops · Tech
                </span>
                <span className="px-2.5 py-1 rounded-md bg-primary-600/80 text-white font-semibold">
                  PDF + .docx
                </span>
              </div>
            </div>
          </div>

          {/* Zero-Scroll Compact Tracker */}
          <TrackerPreview compact />
        </motion.div>
      </div>
    </section>
  );
}
