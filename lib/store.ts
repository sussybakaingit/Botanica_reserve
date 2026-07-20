"use client";

import { create } from "zustand";
import { Product, Hotspot } from "./data";

interface CartItem extends Product {
  qty: number;
}

interface StoreState {
  cart: CartItem[];
  isCartOpen: boolean;
  isHotspotOpen: boolean;
  activeHotspot: Hotspot | null;
  isQuizOpen: boolean;

  addToCart: (product: Product) => void;
  removeFromCart: (id: string) => void;
  updateQty: (id: string, qty: number) => void;
  clearCart: () => void;
  toggleCart: () => void;
  closeCart: () => void;
  openHotspot: (hotspot: Hotspot) => void;
  closeHotspot: () => void;
  toggleQuiz: () => void;
  closeQuiz: () => void;
  cartTotal: () => number;
  cartCount: () => number;
}

export const useStore = create<StoreState>((set, get) => ({
  cart: [],
  isCartOpen: false,
  isHotspotOpen: false,
  activeHotspot: null,
  isQuizOpen: false,

  addToCart: (product: Product) =>
    set((state) => {
      const existing = state.cart.find((item) => item.id === product.id);
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.id === product.id ? { ...item, qty: item.qty + 1 } : item
          ),
        };
      }
      return { cart: [...state.cart, { ...product, qty: 1 }] };
    }),

  removeFromCart: (id: string) =>
    set((state) => ({ cart: state.cart.filter((item) => item.id !== id) })),

  updateQty: (id: string, qty: number) =>
    set((state) => ({
      cart: qty <= 0
        ? state.cart.filter((item) => item.id !== id)
        : state.cart.map((item) => (item.id === id ? { ...item, qty } : item)),
    })),

  clearCart: () => set({ cart: [] }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  closeCart: () => set({ isCartOpen: false }),

  openHotspot: (hotspot: Hotspot) =>
    set({ isHotspotOpen: true, activeHotspot: hotspot }),
  closeHotspot: () => set({ isHotspotOpen: false, activeHotspot: null }),

  toggleQuiz: () => set((state) => ({ isQuizOpen: !state.isQuizOpen })),
  closeQuiz: () => set({ isQuizOpen: false }),

  cartTotal: () => get().cart.reduce((sum, item) => sum + item.price * item.qty, 0),
  cartCount: () => get().cart.reduce((sum, item) => sum + item.qty, 0),
}));
