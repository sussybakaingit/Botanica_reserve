"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { FREE_SHIPPING_THRESHOLD } from "@/lib/data";
import {
  X, Minus, Plus, Trash2, ShoppingBag, Truck, ArrowRight,
} from "lucide-react";

const upsellProducts = [
  { id: "upsell-1", name: "Travel Size Mist", price: 24, image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=200&h=200&fit=crop" },
  { id: "upsell-2", name: "Silk Sleep Mask", price: 38, image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=200&h=200&fit=crop" },
];

export default function CartDrawer() {
  const { cart, isCartOpen, closeCart, removeFromCart, updateQty, cartTotal, addToCart } = useStore();
  const total = cartTotal();
  const progress = Math.min((total / FREE_SHIPPING_THRESHOLD) * 100, 100);
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - total, 0);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="fixed inset-0 bg-slate-900/30 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[440px] bg-warm-50/95 backdrop-blur-xl shadow-2xl z-50 flex flex-col"
          >
            <div className="flex items-center justify-between p-6 border-b border-warm-200">
              <div className="flex items-center gap-3">
                <ShoppingBag size={20} className="text-slate-700" />
                <h3 className="font-serif text-xl font-medium text-slate-900">Your Bag</h3>
                <span className="text-sm text-slate-500">({cart.reduce((sum, item) => sum + item.qty, 0)} items)</span>
              </div>
              <button onClick={closeCart} className="p-2 hover:bg-warm-200 rounded-full transition-colors">
                <X size={20} className="text-slate-600" />
              </button>
            </div>

            {cart.length > 0 && (
              <div className="px-6 py-4 bg-sage-50 border-b border-sage-100">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Truck size={16} className="text-sage-600" />
                    <span className="text-sm font-medium text-sage-700">
                      {remaining > 0 ? `$${remaining} away from free shipping` : "You've unlocked free shipping!"}
                    </span>
                  </div>
                  <span className="text-xs text-sage-600 font-medium">{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-sage-200 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-sage-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                  />
                </div>
              </div>
            )}

            <div className="flex-1 overflow-y-auto">
              {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center px-6">
                  <ShoppingBag size={48} className="text-warm-300 mb-4" />
                  <p className="font-serif text-xl text-slate-400 mb-2">Your bag is empty</p>
                  <p className="text-sm text-slate-500 mb-6">Discover our botanical formulations</p>
                  <button onClick={closeCart} className="px-6 py-2.5 bg-slate-900 text-warm-50 text-sm font-medium hover:bg-slate-800 transition-colors">
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="p-6 space-y-4">
                  {cart.map((item) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className="flex gap-4 p-3 bg-white rounded-lg border border-warm-200"
                    >
                      <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-md" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-slate-900 truncate">{item.name}</p>
                            <p className="text-sm text-slate-500">{item.size}</p>
                          </div>
                          <button onClick={() => removeFromCart(item.id)} className="p-1 text-slate-400 hover:text-red-500 transition-colors">
                            <Trash2 size={14} />
                          </button>
                        </div>
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => updateQty(item.id, item.qty - 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-full border border-warm-300 hover:bg-warm-100 transition-colors"
                            >
                              <Minus size={12} />
                            </button>
                            <span className="w-6 text-center text-sm font-medium">{item.qty}</span>
                            <button
                              onClick={() => updateQty(item.id, item.qty + 1)}
                              className="w-7 h-7 flex items-center justify-center rounded-full border border-warm-300 hover:bg-warm-100 transition-colors"
                            >
                              <Plus size={12} />
                            </button>
                          </div>
                          <p className="font-serif font-medium text-slate-900">${item.price * item.qty}</p>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  <div className="pt-4">
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-500 mb-3">Complete Your Ritual</p>
                    <div className="space-y-3">
                      {upsellProducts.map((upsell) => (
                        <div key={upsell.id} className="flex items-center gap-3 p-3 bg-white/60 rounded-lg border border-warm-200">
                          <img src={upsell.image} alt={upsell.name} className="w-12 h-12 object-cover rounded-md" />
                          <div className="flex-1">
                            <p className="text-sm font-medium text-slate-900">{upsell.name}</p>
                            <p className="text-sm text-slate-500">${upsell.price}</p>
                          </div>
                          <button
                            onClick={() =>
                              addToCart({
                                ...upsell,
                                category: "Accessory",
                                rating: 4.8,
                                reviews: 120,
                                scent: "fresh",
                                skinType: ["all"],
                                climate: ["all"],
                                ingredients: [],
                                size: "One Size",
                              })
                            }
                            className="px-3 py-1.5 text-xs font-medium text-sage-600 bg-sage-50 hover:bg-sage-100 rounded-full transition-colors"
                          >
                            Add
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-warm-200 bg-white/50">
                <div className="space-y-2 mb-4">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Subtotal</span>
                    <span className="font-medium text-slate-900">${total}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Shipping</span>
                    <span className="text-sage-600 font-medium">{remaining > 0 ? "Calculated at checkout" : "Free"}</span>
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-warm-200">
                    <span className="font-medium text-slate-900">Total</span>
                    <span className="font-serif text-xl font-medium text-slate-900">${total}</span>
                  </div>
                </div>
                <button className="w-full flex items-center justify-center gap-2 py-3.5 bg-slate-900 text-warm-50 font-medium hover:bg-slate-800 transition-colors">
                  Checkout <ArrowRight size={16} />
                </button>
                <button onClick={closeCart} className="w-full mt-2 py-2.5 text-sm text-slate-600 hover:text-slate-900 transition-colors">
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
