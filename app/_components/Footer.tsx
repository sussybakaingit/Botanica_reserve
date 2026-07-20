"use client";

import { Leaf, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-warm-400 py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Leaf size={20} className="text-sage-400" />
              <span className="font-serif text-xl font-medium text-warm-50">Botanica Reserve</span>
            </div>
            <p className="text-warm-500 max-w-sm leading-relaxed">
              Botanical formulations crafted with intention. From the soil to your skin, every product tells a story of provenance and care.
            </p>
          </div>
          <div>
            <h4 className="text-xs font-medium uppercase tracking-wider text-warm-300 mb-4">Shop</h4>
            <ul className="space-y-3">
              {["Fragrance", "Skincare", "Body Care", "Gift Sets"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-warm-500 hover:text-warm-300 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-xs font-medium uppercase tracking-wider text-warm-300 mb-4">Company</h4>
            <ul className="space-y-3">
              {["Our Story", "Sustainability", "Journal", "Contact"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm text-warm-500 hover:text-warm-300 transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-warm-600">© 2026 Botanica Reserve. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-warm-600 hover:text-warm-300 transition-colors"><Instagram size={18} /></a>
            <a href="#" className="text-warm-600 hover:text-warm-300 transition-colors"><Twitter size={18} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
}
