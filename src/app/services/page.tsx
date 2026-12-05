"use client";

import dynamic from "next/dynamic";
import { Services } from "@/components/Services";

const Process = dynamic(() => import("@/components/Process").then((mod) => mod.Process));
const Footer = dynamic(() => import("@/components/Footer").then((mod) => mod.Footer));

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background relative z-10 overflow-x-hidden pt-24 md:pt-32">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1200px] h-[600px] bg-primary-900/10 blur-[150px] rounded-full pointer-events-none z-0" />

      <div className="relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-10 px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-xs font-mono uppercase tracking-widest text-zinc-300 mb-6">
            3-Step System + Optional Portfolio Add-On
          </div>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6">
            Done-For-You{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              US Job-Search Engine
            </span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 max-w-2xl mx-auto font-light leading-relaxed">
            Built for US grads and OPT candidates who want manual, JD-tailored applications submitted every week—backed by role-specific PDF + .docx resumes and recruiter-ready LinkedIn profiles.
          </p>
        </div>

        <Services hideHeading />
      </div>

      <Process />
      <Footer />
    </main>
  );
}
