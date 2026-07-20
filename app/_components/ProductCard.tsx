"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star } from "lucide-react";
import { useStore } from "@/lib/store";
import { Product } from "@/lib/data";

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart } = useStore();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative aspect-[3/4] mb-4 overflow-hidden bg-warm-100 rounded-lg">
        <motion.img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        />
        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-slate-900/10 flex items-end justify-center p-4"
            >
              <motion.button
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                transition={{ delay: 0.1 }}
                onClick={(e) => { e.stopPropagation(); addToCart(product); }}
                className="w-full bg-white/90 backdrop-blur-sm text-slate-900 py-3 text-sm font-medium tracking-wide hover:bg-white transition-colors rounded-sm"
              >
                Add to Bag — ${product.price}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2.5 py-0.5 text-xs font-medium tracking-wider uppercase bg-warm-200/90 backdrop-blur-sm text-slate-700 rounded-sm">
            {product.category}
          </span>
        </div>
      </div>

      <div className="space-y-1.5">
        <div className="flex items-center gap-1">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={12}
              className={i < Math.floor(product.rating) ? "text-amber-500 fill-amber-500" : "text-warm-300"}
            />
          ))}
          <span className="text-xs text-slate-500 ml-1">({product.reviews})</span>
        </div>
        <h3 className="font-serif text-lg font-medium text-slate-900 group-hover:text-sage-600 transition-colors duration-300">
          {product.name}
        </h3>
        <div className="flex items-center justify-between">
          <p className="text-sm text-slate-500">{product.size}</p>
          <p className="font-serif text-lg font-medium text-slate-900">${product.price}</p>
        </div>
      </div>
    </motion.div>
  );
}
