"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import {
  ArrowRight,
  Calendar,
  ChevronDown,
  Mail,
  MessageCircleQuestion,
  Search,
} from "lucide-react";
import Link from "next/link";
import { CAL_BOOKING_URL, CONTACT_EMAIL } from "@/config/site";

type Category =
  | "All"
  | "Applications & Process"
  | "Resumes & Deliverables"
  | "Pricing & Guarantees";

const faqs: { question: string; answer: string; category: Category }[] = [
  {
    question: "Do you apply manually or use bots?",
    answer:
      "100% manually by a human specialist—zero auto-apply bots or risky browser extensions. Bots blast unedited PDFs to irrelevant roles and can get your email or LinkedIn flagged. We review each JD, tailor your resume keywords, and carefully complete Workday, Greenhouse, Lever, iCIMS, and LinkedIn forms.",
    category: "Applications & Process",
  },
  {
    question: "How do I track which jobs you applied to?",
    answer:
      "You get 24/7 access to a shared live Google Sheet Tracker updated daily. Every row logs the Company Name, Job Title, Portal, direct Job Link, Date Applied, and the exact Resume Version Used.",
    category: "Applications & Process",
  },
  {
    question: "Do you guarantee interviews?",
    answer:
      "No—and you should avoid any service that claims they can guarantee interviews or job offers. Hiring decisions depend on market demand and your interview performance. What we do guarantee is manual application volume, JD-tailored ATS resume quality, LinkedIn alignment, and 15–20 hours saved every week.",
    category: "Pricing & Guarantees",
  },
  {
    question: "How does payment work?",
    answer:
      "The Starter Sprint ($149) is a one-time payment. On our Job-Search Accelerator ($349) and Intensive Full-Sprint ($549) packages, we offer a 50/50 milestone split: you pay 50% upfront to kick off, and the remaining 50% only after half of your applications are live in your Google Sheet tracker. We accept PayPal and Wise.",
    category: "Pricing & Guarantees",
  },
  {
    question: "Will I get editable Word (.docx) files or only PDF?",
    answer:
      "You receive both an ATS-tested single-column PDF and an editable Microsoft Word (.docx) file. Many US staffing agencies and third-party recruiters require a .docx copy before submitting you to hiring managers.",
    category: "Resumes & Deliverables",
  },
  {
    question: "Can you target multiple roles (like Business Analyst and Data Analyst)?",
    answer:
      "Yes. Our Job-Search Accelerator ($349) includes 2 Role-Specific Master Resumes, and our Intensive Full-Sprint ($549) includes 3 Role-Specific Master Resumes—so you never send a generic resume to distinct tracks like Business Analyst, Financial Analyst, or Supply Chain.",
    category: "Resumes & Deliverables",
  },
  {
    question: "How do you handle OPT / sponsorship questions on applications?",
    answer:
      "During onboarding we confirm your exact work authorization status (OPT, STEM-OPT, CPT, H-1B, US Citizen/GC) and your rules for sponsorship questions, so every application is answered accurately and consistently.",
    category: "Applications & Process",
  },
  {
    question: "Can I add a portfolio or extra applications later?",
    answer:
      "Yes. You can add a Custom Web / Case-Study Portfolio (+$99), Extra 100 Tailored Applications (+$129), or an Additional Role-Specific Resume (+$39) à la carte at any point during or after your sprint.",
    category: "Pricing & Guarantees",
  },
];

const categories: Category[] = [
  "All",
  "Applications & Process",
  "Resumes & Deliverables",
  "Pricing & Guarantees",
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredFaqs = faqs.filter((faq) => {
    const matchesSearch =
      faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section
      id="faq"
      className="py-16 md:py-24 relative overflow-hidden flex flex-col items-center"
    >
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-[1000px] h-[500px] bg-primary-900/10 blur-[120px] rounded-full pointer-events-none z-0" />

      <div className="w-full mx-auto px-4 sm:px-6 md:px-12 max-w-5xl relative z-10">
        <div className="text-center mb-14 flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-zinc-300 text-xs font-mono uppercase tracking-widest mb-8 backdrop-blur-md"
          >
            <MessageCircleQuestion className="w-4 h-4 text-primary-400" />
            Honest Answers
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 leading-[1.1]"
          >
            Frequently Asked{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-400 via-accent-400 to-emerald-400">
              Questions
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-lg text-zinc-400 max-w-2xl text-center font-light mb-10"
          >
            Straight answers on manual submissions, Google Sheet tracking, 50/50 split payments, and what we do—and don&apos;t—guarantee.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="relative w-full max-w-2xl"
          >
            <div className="absolute inset-y-0 left-0 pl-4 sm:pl-6 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-zinc-500" />
            </div>
            <input
              type="text"
              placeholder="Search questions (bots, tracker, docx)..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenIndex(null);
              }}
              className="block w-full pl-11 pr-4 py-3.5 sm:pl-14 sm:pr-6 sm:py-4 bg-zinc-900/50 border border-white/10 rounded-2xl text-sm sm:text-base text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500/50 transition-all"
            />
          </motion.div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-10 sm:mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => {
                setActiveCategory(category);
                setOpenIndex(null);
              }}
              className={`px-3.5 py-1.5 sm:px-5 sm:py-2 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                activeCategory === category
                  ? "bg-primary-600 text-white shadow-[0_0_20px_rgba(99,102,241,0.35)]"
                  : "bg-white/5 text-zinc-400 border border-white/10 hover:bg-white/10 hover:text-zinc-200"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="max-w-4xl mx-auto space-y-4 min-h-[360px]">
          <AnimatePresence>
            {filteredFaqs.length > 0 ? (
              filteredFaqs.map((faq) => {
                const globalIndex = faqs.indexOf(faq);
                const isOpen = openIndex === globalIndex;
                return (
                  <motion.div
                    key={faq.question}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                    className={`border rounded-2xl overflow-hidden backdrop-blur-md transition-colors duration-300 ${
                      isOpen
                        ? "bg-zinc-900 border-primary-500/35 shadow-[0_0_30px_rgba(99,102,241,0.1)]"
                        : "bg-black/40 border-white/10 hover:border-white/20 hover:bg-zinc-900/50"
                    }`}
                  >
                    <button
                      className="w-full px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between text-left focus:outline-none"
                      onClick={() => setOpenIndex(isOpen ? null : globalIndex)}
                    >
                      <span
                        className={`font-bold text-base md:text-lg transition-colors pr-4 sm:pr-6 ${
                          isOpen ? "text-primary-300" : "text-white"
                        }`}
                      >
                        {faq.question}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isOpen ? "bg-primary-500/20" : "bg-white/5"
                        }`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-primary-400" : "text-zinc-400"
                          }`}
                        />
                      </div>
                    </button>

                    <div
                      className={`px-4 sm:px-6 overflow-hidden transition-all duration-300 ease-in-out ${
                        isOpen ? "max-h-[700px] pb-5 sm:pb-6 opacity-100" : "max-h-0 opacity-0"
                      }`}
                    >
                      <p className="text-zinc-300 text-sm md:text-base leading-relaxed border-t border-white/10 pt-5 font-light">
                        {faq.answer}
                      </p>
                    </div>
                  </motion.div>
                );
              })
            ) : (
              <div className="text-center py-16 text-zinc-500">
                No questions found matching &quot;{searchQuery}&quot;.
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom CTA */}
        <div className="mt-16 md:mt-20 relative p-6 sm:p-8 md:p-12 rounded-3xl bg-gradient-to-br from-zinc-900 to-black border border-white/10 text-center overflow-hidden">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Still have a question about your target roles?
          </h3>
          <p className="text-zinc-400 mb-8 max-w-xl mx-auto text-sm md:text-base">
            Book a free 15-minute audit call or send us an email—we&apos;ll give you a straightforward answer before you spend a dollar.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-2xl font-bold text-sm transition-all shadow-[0_0_20px_rgba(99,102,241,0.3)]"
            >
              <Calendar className="w-4 h-4" />
              Book Free 15-Min Call
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-2xl font-bold text-sm transition-all"
            >
              <Mail className="w-4 h-4" />
              {CONTACT_EMAIL}
            </a>
            <Link
              href="/pricing"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-200 rounded-2xl font-bold text-sm transition-all"
            >
              View Pricing
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
