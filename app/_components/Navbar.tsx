"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { ShoppingBag, Search, Menu, X, Sparkles } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { toggleCart, toggleQuiz } = useStore();
  const cartCount = useStore((state) => state.cartCount());

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Fragrance", href: "#" },
    { label: "Skincare", href: "#" },
    { label: "Rituals", href: "#" },
    { label: "Journal", href: "#" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-warm-50/90 backdrop-blur-md shadow-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-6">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2 -ml-2 text-slate-900 hover:bg-warm-200 rounded-lg transition-colors"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
              <a href="/" className="font-serif text-2xl font-medium tracking-tight text-slate-900">
                Botanica Reserve
              </a>
            </div>

            <div className="hidden lg:flex items-center gap-10">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors tracking-wide relative group"
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-slate-900 transition-all duration-300 group-hover:w-full" />
                </a>
              ))}
            </div>

            <div className="flex items-center gap-5">
              <button className="hidden sm:block p-2 text-slate-600 hover:text-slate-900 transition-colors" aria-label="Search">
                <Search size={20} />
              </button>
              <button
                onClick={toggleQuiz}
                className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors tracking-wide"
              >
                <Sparkles size={16} />
                Quiz
              </button>
              <button
                onClick={toggleCart}
                className="relative p-2 text-slate-600 hover:text-slate-900 transition-colors"
                aria-label="Cart"
              >
                <ShoppingBag size={20} />
                <AnimatePresence>
                  {cartCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-slate-900 text-warm-50 text-[10px] font-bold flex items-center justify-center rounded-full"
                    >
                      {cartCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-20 z-40 bg-warm-50/95 backdrop-blur-lg border-b border-warm-200 lg:hidden"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href} className="block text-lg font-serif text-slate-900 py-2" onClick={() => setMobileMenuOpen(false)}>
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => { setMobileMenuOpen(false); toggleQuiz(); }}
                className="flex items-center gap-2 text-lg font-serif text-sage-600 py-2"
              >
                <Sparkles size={18} />
                Find Your Ritual
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
