"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, Mail, MessageCircle } from "lucide-react";
import Link from "next/link";
import {
  ACCEPTED_PAYMENT_METHODS,
  CAL_BOOKING_URL,
  CONTACT_EMAIL,
  WHATSAPP_URL,
} from "@/config/site";

export function Footer() {
  return (
    <footer
      id="booking"
      className="pt-16 pb-10 bg-black border-t border-white/10 relative overflow-hidden"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-[1px] bg-gradient-to-r from-transparent via-primary-500/50 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-32 bg-primary-600/10 blur-[100px] pointer-events-none" />

      <div className="w-full mx-auto px-4 sm:px-6 md:px-12 max-w-6xl relative z-10">
        {/* Pre-Footer CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-br from-primary-900/35 to-zinc-950 border border-primary-500/30 rounded-3xl md:rounded-[2.5rem] p-6 sm:p-8 md:p-12 text-center max-w-5xl mx-auto mb-14 relative overflow-hidden shadow-2xl"
        >
          <div className="relative z-10">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-5 tracking-tight">
              Reclaim 20 Hours Every Week.
            </h2>
            <p className="text-lg md:text-xl text-zinc-300 mb-9 max-w-2xl mx-auto leading-relaxed font-light">
              Book a free 15-minute resume audit and role strategy call—or review our 50/50 split sprint packages.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <a
                href={CAL_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white font-bold text-base rounded-2xl transition-all shadow-[0_0_30px_rgba(99,102,241,0.35)]"
              >
                <Calendar className="w-5 h-5" />
                Book Free 15-Min Call
                <ArrowRight className="w-4 h-4" />
              </a>
              <Link
                href="/pricing"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white font-bold text-base rounded-2xl transition-all"
              >
                View Sprint Packages
              </Link>
            </div>
          </div>
        </motion.div>

        {/* Primary Contact & Accepted Payments */}
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="w-full max-w-2xl grid sm:grid-cols-2 gap-4 mb-10">
            <a
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors group bg-white/5 border border-white/10 hover:border-primary-500/40 p-4 sm:p-5 rounded-2xl"
            >
              <div className="w-11 h-11 bg-primary-500/15 border border-primary-500/30 rounded-xl flex shrink-0 items-center justify-center">
                <Calendar className="w-5 h-5 text-primary-400" />
              </div>
              <div className="text-left min-w-0">
                <div className="font-semibold text-sm text-white">15-Min Strategy Call</div>
                <div className="text-xs text-zinc-400 truncate">Book directly via WhatsApp</div>
              </div>
            </a>

            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors group bg-white/5 border border-white/10 hover:border-white/25 p-4 sm:p-5 rounded-2xl"
            >
              <div className="w-11 h-11 bg-white/5 border border-white/10 rounded-xl flex shrink-0 items-center justify-center">
                <Mail className="w-5 h-5 text-accent-400" />
              </div>
              <div className="text-left min-w-0">
                <div className="font-semibold text-sm text-white">Direct Email</div>
                <div className="text-xs text-zinc-400 truncate">{CONTACT_EMAIL}</div>
              </div>
            </a>
          </div>

          <div>
            <p className="text-xs text-zinc-500 mb-3 font-mono uppercase tracking-wider">
              Accepted US Payment Methods (50/50 Split on $349 & $549)
            </p>
            <div className="flex justify-center gap-3">
              {ACCEPTED_PAYMENT_METHODS.map((method) => (
                <div
                  key={method}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-white font-semibold text-sm"
                >
                  {method}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-6 text-zinc-500 text-sm">
            <span>© {new Date().getFullYear()} Career Catalyst. All rights reserved.</span>
            <Link href="/services" className="hover:text-white transition-colors">
              Services
            </Link>
            <Link href="/pricing" className="hover:text-white transition-colors">
              Pricing
            </Link>
            <Link href="/faq" className="hover:text-white transition-colors">
              FAQ
            </Link>
          </div>
          <div className="flex items-center gap-4 text-zinc-500">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              aria-label="Email Career Catalyst"
              className="hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Optional WhatsApp contact"
              title="Optional WhatsApp"
              className="hover:text-zinc-300 transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
