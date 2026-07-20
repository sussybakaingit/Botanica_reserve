"use client";

import { motion } from "framer-motion";
import { ArrowRight, Leaf } from "lucide-react";
import { useStore } from "@/lib/store";

export default function Hero() {
  const { toggleQuiz } = useStore();

  return (
    <section className="relative min-h-screen flex items-center bg-warm-50 overflow-hidden">
      <div className="absolute inset-0 opacity-30 pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-sage-200 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-sand-300 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-warm-200 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 w-full relative z-10 pt-20">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl"
          >
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 bg-warm-200/80 text-slate-700 text-xs font-medium tracking-wider uppercase rounded-full mb-6"
            >
              New Collection — Summer 2026
            </motion.span>

            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-medium text-slate-900 leading-[1.05] mb-6">
              Botanica<br />
              <span className="italic font-normal text-sage-600">Reserve</span>
            </h1>

            <p className="text-lg text-slate-600 leading-relaxed mb-8 max-w-md">
              Botanical formulations crafted with intention. Each product tells the story of its origin—from the soil to your skin.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#products"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 text-warm-50 text-sm font-medium tracking-wide hover:bg-slate-800 transition-colors"
              >
                Explore Collection
                <ArrowRight size={16} />
              </motion.a>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={toggleQuiz}
                className="inline-flex items-center gap-2 px-6 py-3 border border-slate-900 text-slate-900 text-sm font-medium tracking-wide hover:bg-slate-900 hover:text-warm-50 transition-all"
              >
                Find Your Ritual
              </motion.button>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="mt-14 flex items-center gap-8"
            >
              {[
                { value: "98%", label: "Natural Origin" },
                { value: "47", label: "Botanical Sources" },
                { value: "0", label: "Synthetic Fragrances" },
              ].map((stat) => (
                <div key={stat.label} className="text-center sm:text-left">
                  <p className="font-serif text-3xl font-medium text-slate-900">{stat.value}</p>
                  <p className="text-xs text-slate-500 uppercase tracking-wider mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative hidden lg:block"
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto">
              <div className="absolute inset-0 bg-gradient-to-b from-sage-100/50 to-sand-200/50 rounded-2xl" />
              <img
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=800&fit=crop"
                alt="Botanica Reserve Signature Bottle"
                className="relative z-10 w-full h-full object-cover rounded-2xl shadow-2xl"
              />
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-6 -left-6 bg-white/80 backdrop-blur-md p-4 rounded-xl shadow-lg z-20"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-sage-100 rounded-full flex items-center justify-center">
                    <Leaf size={18} className="text-sage-600" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-900">Sustainably Sourced</p>
                    <p className="text-xs text-slate-500">From 12 countries</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-6 h-10 border-2 border-slate-300 rounded-full flex justify-center pt-2"
        >
          <div className="w-1 h-2 bg-slate-400 rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
