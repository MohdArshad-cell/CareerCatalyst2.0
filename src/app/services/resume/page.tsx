/* eslint-disable @next/next/no-img-element */
"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import dynamic from "next/dynamic";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Crosshair,
  FileCheck2,
  FileText,
  Target,
  X,
} from "lucide-react";
import Link from "next/link";
import { getWhatsAppUrl } from "@/config/site";

const ResumeSlider = dynamic(() =>
  import("@/components/ResumeSlider").then((mod) => mod.ResumeSlider)
);
const ATSScanner = dynamic(() =>
  import("@/components/ATSScanner").then((mod) => mod.ATSScanner)
);
const Footer = dynamic(() =>
  import("@/components/Footer").then((mod) => mod.Footer)
);

export default function ResumeServicePage() {
  const [lightboxImage, setLightboxImage] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      setMounted(true);
    }, 0);
  }, []);

  return (
    <main className="min-h-screen bg-background relative z-10 overflow-x-hidden pt-24 md:pt-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[600px] bg-blue-900/10 blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 mb-24">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-zinc-400 hover:text-white transition-colors mb-12 mt-4 font-medium group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Services
        </Link>

        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
            <span className="text-xs font-mono text-zinc-300 tracking-widest uppercase">
              Step 02 · PDF + Editable Word (.docx)
            </span>
          </motion.div>

          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Role-Specific{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400">
              ATS Resumes
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-3xl mx-auto font-light leading-relaxed">
            Built for US roles across Business, Data, Finance, Supply Chain, Operations, and Tech. Get 1–3 distinct Master Resumes delivered in both ATS-tested single-column PDF and editable Word (.docx).
          </p>
        </div>

        {/* Clean Single-Column Layouts */}
        <div className="mb-24">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              ATS-Tested Single-Column Formats
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Clean, recruiter-familiar layouts with zero multi-column traps or graphics—built to autofill Workday and Greenhouse accurately every time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { src: "/resumes/elegant_preview.png", name: "Executive Single-Column" },
              { src: "/resumes/modern_line_preview.png", name: "Modern Analyst Format" },
              { src: "/resumes/one_column_preview.png", name: "US Grad Standard" },
              { src: "/resumes/professional_preview.png", name: "Finance & Ops Classic" },
            ].map((tpl) => (
              <div
                key={tpl.name}
                className="bg-zinc-950 border border-white/10 rounded-2xl p-6 hover:border-blue-500/50 transition-colors group flex flex-col justify-between"
              >
                <div
                  onClick={() => setLightboxImage(tpl.src)}
                  className="bg-zinc-900/50 rounded-xl overflow-hidden mb-6 border border-white/5 block cursor-pointer"
                >
                  <img
                    src={tpl.src}
                    alt={tpl.name}
                    className="w-full h-auto opacity-85 group-hover:opacity-100 transition-opacity hover:scale-105 duration-500"
                  />
                </div>
                <h3 className="text-lg font-bold text-white text-center">{tpl.name}</h3>
              </div>
            ))}
          </div>
        </div>

        {/* Multi-Role Targeting & Impact Rewrite */}
        <div className="mb-24 space-y-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-white mb-4">
              Built Around Your Target Roles
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto">
              Sending one generic resume to Business Analyst, Operations, and Finance roles kills your match score. We create dedicated tracks.
            </p>
          </div>

          <div className="bg-black/40 border border-white/10 rounded-3xl p-8 md:p-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Target className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="text-2xl font-bold text-white">
                Impact & Metric Rewrite (Non-Tech + Tech)
              </h3>
            </div>
            <p className="text-zinc-400 mb-8 max-w-3xl leading-relaxed">
              We translate internships, capstones, and part-time campus roles into clear business outcomes with quantified metrics and action verbs.
            </p>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="bg-red-500/5 border border-red-500/15 rounded-2xl p-6 relative">
                <span className="inline-block bg-red-500/20 text-red-400 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  BEFORE (GENERIC)
                </span>
                <p className="text-zinc-300 italic text-sm leading-relaxed">
                  &quot;Helped the finance team with monthly Excel spreadsheets and tracked vendor invoices.&quot;
                </p>
              </div>
              <div className="bg-emerald-500/5 border border-emerald-500/25 rounded-2xl p-6 relative">
                <span className="inline-block bg-emerald-500/20 text-emerald-400 text-xs font-bold px-3 py-1 rounded-full mb-3">
                  AFTER (QUANTIFIED IMPACT)
                </span>
                <p className="text-zinc-200 text-sm leading-relaxed">
                  &quot;Automated monthly AP reconciliation across 140+ vendor accounts using Excel (VLOOKUP, PivotTables), cutting month-end close prep time by 30%.&quot;
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-black/40 border border-white/10 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Crosshair className="w-6 h-6 text-indigo-400" />
                <h3 className="text-xl font-bold text-white">Multi-Role Master Resumes</h3>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                Applying to both Business Analyst and Financial/Operations Analyst roles? We build separate Master Resumes so each application speaks directly to that hiring manager&apos;s priorities.
              </p>
            </div>

            <div className="bg-black/40 border border-white/10 rounded-3xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <FileCheck2 className="w-6 h-6 text-emerald-400" />
                <h3 className="text-xl font-bold text-white">PDF + Editable Word (.docx)</h3>
              </div>
              <p className="text-zinc-400 text-sm leading-relaxed">
                US staffing agencies and recruiters frequently request an editable Word document to submit you to hiring managers. You get both a clean single-column PDF and an editable `.docx` file.
              </p>
            </div>
          </div>
        </div>

        {/* Deliverables Box */}
        <div className="bg-blue-500/10 border border-blue-500/25 rounded-3xl p-8 md:p-10 mb-24 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-blue-300 mb-3">
              <FileText className="w-4 h-4" />
              What You Receive
            </div>
            <h3 className="text-2xl font-bold text-white mb-3">
              Ready for Portals & US Staffing Agencies
            </h3>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Every resume is formatted without invisible tables or text boxes so Workday, Greenhouse, Lever, and iCIMS extract 100% of your dates, titles, and skills cleanly.
            </p>
          </div>
          <ul className="space-y-3">
            {[
              "ATS-tested Single-Column PDF",
              "Editable Microsoft Word (.docx) file",
              "1–3 Role-Specific Master versions (by tier)",
              "Per-JD keyword tailoring during active sprints",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-zinc-200">
                <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ResumeSlider />
      <ATSScanner />

      <div className="max-w-5xl mx-auto px-6 md:px-12 my-24">
        <div className="text-center bg-zinc-900/50 border border-white/10 rounded-3xl p-10 md:p-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Want Us to Audit Your Current Resume?
          </h2>
          <p className="text-zinc-400 mb-8 max-w-2xl mx-auto">
            Book a free 15-minute call—we&apos;ll show you what&apos;s getting filtered out and which role tracks fit your background best.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={getWhatsAppUrl(
                "Hi, I'd like to book a Free 15-Min Resume Audit (PDF + .docx)."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold rounded-2xl transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)]"
            >
              <Calendar className="w-5 h-5" />
              Book Free 15-Min Call
              <ArrowRight className="w-4 h-4" />
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold rounded-2xl transition-all"
            >
              View Sprint Packages
            </Link>
          </div>
        </div>
      </div>

      <Footer />

      {mounted &&
        createPortal(
          <AnimatePresence>
            {lightboxImage && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[99999] bg-black/95 backdrop-blur-md flex items-center justify-center p-4 md:p-6"
                onClick={() => setLightboxImage(null)}
              >
                <motion.div
                  initial={{ scale: 0.95, opacity: 0, y: 10 }}
                  animate={{ scale: 1, opacity: 1, y: 0 }}
                  exit={{ scale: 0.95, opacity: 0, y: 10 }}
                  transition={{ type: "spring", damping: 30, stiffness: 300 }}
                  className="relative w-full max-w-5xl flex flex-col items-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="w-full flex justify-between items-center mb-4">
                    <button
                      onClick={() => setLightboxImage(null)}
                      className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white transition-all backdrop-blur-md"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span className="font-medium text-sm">Back to Page</span>
                    </button>
                    <button
                      onClick={() => setLightboxImage(null)}
                      className="p-2 bg-white/10 hover:bg-white/20 border border-white/20 rounded-full text-white transition-all backdrop-blur-md"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="relative w-full flex justify-center bg-zinc-900/50 rounded-2xl p-2 border border-white/10 shadow-2xl">
                    <img
                      src={lightboxImage}
                      alt="Template Preview Fullscreen"
                      className="max-w-full max-h-[85vh] object-contain rounded-xl"
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </main>
  );
}
