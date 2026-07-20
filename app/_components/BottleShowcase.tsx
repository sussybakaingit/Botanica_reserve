"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { HOTSPOTS, INGREDIENTS } from "@/lib/data";
import {
  MapPin, ChevronRight, Leaf, Droplets, Flower2,
  TreePine, Gem, Citrus, Sun, Heart,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number | string; className?: string }>> = {
  Leaf, Droplets, Flower2, TreePine, Gem, Citrus, Sun, Heart,
};

export default function BottleShowcase() {
  const { openHotspot } = useStore();
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  return (
    <section className="py-24 bg-slate-900 text-warm-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="inline-flex items-center px-3 py-1.5 bg-slate-800 text-warm-300 text-xs font-medium tracking-wider uppercase rounded-full mb-6">
              The Craft
            </span>

            <h2 className="font-serif text-4xl sm:text-5xl font-medium mb-6 leading-tight">
              Every Ingredient<br />
              <span className="italic text-sage-300">Has a Story</span>
            </h2>

            <p className="text-warm-400 leading-relaxed mb-8 max-w-md">
              Hover over the pulsing markers on our signature bottle to discover the provenance, benefits, and sourcing journey of each key ingredient.
            </p>

            <div className="space-y-3">
              {HOTSPOTS.map((hotspot) => {
                const ing = INGREDIENTS[hotspot.ingredient];
                const IconComponent = iconMap[ing.icon] || Leaf;
                const isActive = activeHotspotId === hotspot.id;

                return (
                  <motion.button
                    key={hotspot.id}
                    whileHover={{ x: 4 }}
                    onClick={() => openHotspot(hotspot)}
                    onMouseEnter={() => setActiveHotspotId(hotspot.id)}
                    onMouseLeave={() => setActiveHotspotId(null)}
                    className={`w-full flex items-center gap-4 p-4 rounded-xl text-left transition-all ${
                      isActive
                        ? "bg-slate-800 border border-sage-500/30"
                        : "bg-slate-800/50 hover:bg-slate-800 border border-transparent"
                    }`}
                  >
                    <div className="w-10 h-10 bg-sage-500/20 rounded-full flex items-center justify-center flex-shrink-0">
                      <IconComponent size={18} className="text-sage-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-warm-100">{ing.name}</p>
                      <p className="text-sm text-warm-500 truncate">{ing.origin}</p>
                    </div>
                    <ChevronRight size={16} className={`text-warm-600 flex-shrink-0 transition-colors ${isActive ? "text-sage-400" : ""}`} />
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] max-w-sm mx-auto">
              <div className="absolute inset-0 bg-gradient-to-b from-sage-900/20 to-slate-900 rounded-3xl" />
              <img
                src="https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=800&fit=crop"
                alt="Botanica Reserve Bottle"
                className="relative z-10 w-full h-full object-cover rounded-3xl opacity-90"
              />

              {HOTSPOTS.map((hotspot) => {
                const ing = INGREDIENTS[hotspot.ingredient];
                const isActive = activeHotspotId === hotspot.id;

                return (
                  <motion.button
                    key={hotspot.id}
                    className="absolute z-20"
                    style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%`, transform: "translate(-50%, -50%)" }}
                    onClick={() => openHotspot(hotspot)}
                    onMouseEnter={() => setActiveHotspotId(hotspot.id)}
                    onMouseLeave={() => setActiveHotspotId(null)}
                    whileHover={{ scale: 1.3 }}
                  >
                    <div className="relative">
                      <div className={`w-4 h-4 rounded-full transition-colors ${isActive ? "bg-sage-400" : "bg-sage-400/80"}`} />
                      <div className={`absolute inset-0 rounded-full animate-ping ${isActive ? "bg-sage-400/60" : "bg-sage-400/40"}`} />
                      <div className={`absolute inset-0 rounded-full animate-pulse-slow scale-150 ${isActive ? "bg-sage-400/30" : "bg-sage-400/20"}`} />
                    </div>

                    <AnimatePresence>
                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.9 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.9 }}
                          className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 bg-white text-slate-900 px-4 py-2 rounded-lg shadow-xl whitespace-nowrap"
                        >
                          <p className="text-sm font-medium">{ing.name}</p>
                          <p className="text-xs text-slate-500">{ing.benefit}</p>
                          <div className="absolute left-1/2 -translate-x-1/2 top-full w-2 h-2 bg-white rotate-45" />
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
