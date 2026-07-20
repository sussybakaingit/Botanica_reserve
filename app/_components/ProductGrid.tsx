"use client";

import { motion } from "framer-motion";
import { PRODUCTS } from "@/lib/data";
import ProductCard from "./ProductCard";

export default function ProductGrid() {
  return (
    <section id="products" className="py-24 bg-warm-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center px-3 py-1.5 bg-warm-200/80 text-slate-700 text-xs font-medium tracking-wider uppercase rounded-full mb-4">
            The Collection
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-slate-900 mb-4">
            Curated Formulations
          </h2>
          <p className="text-slate-600 max-w-xl mx-auto">
            Each product is a meditation on a single botanical ingredient, elevated through modern alchemy.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {PRODUCTS.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
