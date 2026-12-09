"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll } from "framer-motion";
import { Calendar, Menu, X } from "lucide-react";
import Link from "next/link";
import { CAL_BOOKING_URL } from "@/config/site";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Services", href: "/services" },
    { name: "Pricing", href: "/pricing" },
    { name: "About Us", href: "/about" },
    { name: "FAQ", href: "/faq" },
    { name: "Blog", href: "/blog" },
  ];

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-primary-500 via-accent-500 to-emerald-500 origin-left z-[100]"
        style={{ scaleX: scrollYProgress }}
      />
      <div className="fixed top-3 sm:top-4 left-0 w-full z-50 flex justify-center px-3 sm:px-4">
        <header
          className={`transition-all duration-500 rounded-2xl border ${
            isScrolled
              ? "bg-black/75 backdrop-blur-xl border-white/10 shadow-[0_0_30px_rgba(99,102,241,0.15)] py-3 px-4 sm:px-6 w-full max-w-5xl"
              : "bg-black/30 backdrop-blur-md border-white/5 py-3.5 sm:py-4 px-4 sm:px-6 w-full max-w-6xl"
          }`}
        >
          <div className="flex items-center justify-between">
            <Link
              href="/"
              className="font-bold text-lg tracking-tight text-white flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-accent-400 flex items-center justify-center shadow-[0_0_15px_rgba(99,102,241,0.4)]">
                <span className="text-black font-black text-xs">CC</span>
              </div>
              <span className="hidden sm:block font-mono text-sm uppercase tracking-widest text-zinc-200">
                Career Catalyst
              </span>
            </Link>

            <nav className="hidden lg:flex items-center gap-4 xl:gap-8 bg-white/5 px-6 py-2 rounded-full border border-white/5 relative">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-xs uppercase tracking-widest font-medium text-zinc-400 hover:text-white transition-colors"
                >
                  {link.name}
                </Link>
              ))}
            </nav>

            <a
              href={CAL_BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 bg-primary-600 hover:bg-primary-500 text-white text-xs uppercase tracking-widest font-bold rounded-full shadow-[0_0_20px_rgba(99,102,241,0.3)] transition-all"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Free 15-Min Call</span>
            </a>

            <button
              className="lg:hidden text-white bg-white/10 p-2 rounded-lg"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>

          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mt-3 overflow-y-auto max-h-[calc(100dvh-5.5rem)] border-t border-white/10 bg-black/85 backdrop-blur-xl rounded-xl px-2"
              >
                <div className="flex flex-col gap-2 py-4">
                  {navLinks.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="text-sm font-mono uppercase tracking-widest text-zinc-400 hover:text-white transition-colors py-3 px-4 rounded-lg hover:bg-white/5"
                    >
                      {link.name}
                    </Link>
                  ))}
                  <a
                    href={CAL_BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="w-full px-5 py-3 bg-primary-600 hover:bg-primary-500 text-white text-center font-bold font-mono text-xs uppercase tracking-widest rounded-lg mt-2 inline-flex items-center justify-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    Book Free 15-Min Call
                  </a>
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </header>
      </div>
    </>
  );
}
