"use client";

import Navbar from "./_components/Navbar";
import Hero from "./_components/Hero";
import ProductGrid from "./_components/ProductGrid";
import BottleShowcase from "./_components/BottleShowcase";
import QuizFlow from "./_components/QuizFlow";
import CartDrawer from "./_components/CartDrawer";
import HotspotInspector from "./_components/HotspotInspector";
import Footer from "./_components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <ProductGrid />
      <BottleShowcase />
      <Footer />
      <CartDrawer />
      <HotspotInspector />
      <QuizFlow />
    </main>
  );
}
