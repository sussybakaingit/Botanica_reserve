"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { INGREDIENTS } from "@/lib/data";
import {
  X, MapPin, Check, Leaf, Droplets, Flower2,
  TreePine, Gem, Citrus, Sun, Heart,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number | string; className?: string }>> = {
  Leaf, Droplets, Flower2, TreePine, Gem, Citrus, Sun, Heart,
};

export default function HotspotInspector() {
  const { isHotspotOpen, activeHotspot, closeHotspot } = useStore();
  const ingredient = activeHotspot ? INGREDIENTS[activeHotspot.ingredient] : null;

  if (!ingredient) return null;

  const IconComponent = iconMap[ingredient.icon] || Leaf;

  return (
    <AnimatePresence>
      {isHotspotOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeHotspot}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[480px] bg-warm-50/95 backdrop-blur-xl shadow-2xl z-50 overflow-y-auto"
          >
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-medium tracking-wider uppercase bg-warm-200 text-slate-700">
                  Ingredient Profile
                </span>
                <button onClick={closeHotspot} className="p-2 hover:bg-warm-200 rounded-full transition-colors">
                  <X size={20} className="text-slate-600" />
                </button>
              </div>

              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                <div className="w-16 h-16 bg-sage-100 rounded-2xl flex items-center justify-center mb-6">
                  <IconComponent size={28} className="text-sage-600" />
                </div>

                <h3 className="font-serif text-3xl font-medium text-slate-900 mb-2">{ingredient.name}</h3>
                <p className="text-sage-600 font-medium mb-6">{ingredient.benefit}</p>

                <div className="space-y-6">
                  <div className="bg-white/60 rounded-xl p-5 border border-warm-200">
                    <div className="flex items-center gap-2 mb-2">
                      <MapPin size={16} className="text-sage-500" />
                      <span className="text-xs font-medium uppercase tracking-wider text-slate-500">Origin</span>
                    </div>
                    <p className="text-slate-800 font-medium">{ingredient.origin}</p>
                  </div>

                  <div>
                    <h4 className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-3">About This Ingredient</h4>
                    <p className="text-slate-700 leading-relaxed text-sm">{ingredient.description}</p>
                  </div>

                  <div className="pt-4 border-t border-warm-200 space-y-2">
                    {["Certified Organic", "Fair Trade Sourced", "Cold-Processed"].map((cert) => (
                      <div key={cert} className="flex items-center gap-2 text-sage-600">
                        <Check size={16} />
                        <span className="text-sm font-medium">{cert}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
