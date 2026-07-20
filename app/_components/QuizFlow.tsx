"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "@/lib/store";
import { PRODUCTS } from "@/lib/data";
import {
  Sparkles, ChevronLeft, X, Droplets, Heart, TreePine,
  Flower2, Citrus, Wind, Sun, Cloud, Snowflake,
  Check, ShoppingBag,
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ size?: number | string; className?: string }>> = {
  Droplets, Heart, TreePine, Flower2, Citrus, Wind, Sun, Cloud, Snowflake,
};

interface Question {
  id: string;
  title: string;
  subtitle: string;
  options: { value: string; label: string; icon: string; desc: string }[];
}

const questions: Question[] = [
  {
    id: "skinType",
    title: "What is your skin type?",
    subtitle: "This helps us match textures and active ingredients.",
    options: [
      { value: "dry", label: "Dry", icon: "Droplets", desc: "Tight, flaky, needs rich moisture" },
      { value: "oily", label: "Oily", icon: "Droplets", desc: "Shiny, prone to congestion" },
      { value: "combination", label: "Combination", icon: "Droplets", desc: "Oily T-zone, dry cheeks" },
      { value: "sensitive", label: "Sensitive", icon: "Heart", desc: "Reactive, redness-prone" },
    ],
  },
  {
    id: "scent",
    title: "Which scent family speaks to you?",
    subtitle: "Your fragrance preference guides our curation.",
    options: [
      { value: "floral", label: "Floral", icon: "Flower2", desc: "Rose, jasmine, neroli" },
      { value: "woody", label: "Woody", icon: "TreePine", desc: "Sandalwood, vetiver, cedar" },
      { value: "citrus", label: "Citrus", icon: "Citrus", desc: "Bergamot, grapefruit, neroli" },
      { value: "fresh", label: "Fresh", icon: "Wind", desc: "Green tea, aloe, marine" },
    ],
  },
  {
    id: "climate",
    title: "What is your climate like?",
    subtitle: "Climate affects how products perform on your skin.",
    options: [
      { value: "temperate", label: "Temperate", icon: "Cloud", desc: "Mild, four seasons" },
      { value: "humid", label: "Humid", icon: "Droplets", desc: "Tropical, high moisture" },
      { value: "dry", label: "Dry", icon: "Sun", desc: "Arid, low humidity" },
      { value: "cold", label: "Cold", icon: "Snowflake", desc: "Harsh winters" },
    ],
  },
  {
    id: "concern",
    title: "Your primary skin concern?",
    subtitle: "We will prioritize ingredients that target this.",
    options: [
      { value: "hydration", label: "Hydration", icon: "Droplets", desc: "Deep moisture & plumping" },
      { value: "aging", label: "Anti-Aging", icon: "Sparkles", desc: "Fine lines & elasticity" },
      { value: "brightening", label: "Brightening", icon: "Sun", desc: "Dullness & dark spots" },
      { value: "soothing", label: "Soothing", icon: "Heart", desc: "Redness & irritation" },
    ],
  },
];

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
};

export default function QuizFlow() {
  const { isQuizOpen, closeQuiz, addToCart } = useStore();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [direction, setDirection] = useState(1);
  const [showResults, setShowResults] = useState(false);

  const handleAnswer = (value: string) => {
    const newAnswers = { ...answers, [questions[step].id]: value };
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setDirection(1);
      setStep(step + 1);
    } else {
      setShowResults(true);
    }
  };

  const handleBack = () => {
    if (step > 0) {
      setDirection(-1);
      setStep(step - 1);
    }
  };

  const getRecommendations = () => {
    return PRODUCTS.filter((p) => {
      const skinMatch = p.skinType.includes("all") || p.skinType.includes(answers.skinType);
      const scentMatch = p.scent === answers.scent || answers.scent === "fresh";
      const climateMatch = p.climate.includes("all") || p.climate.includes(answers.climate);
      return skinMatch && scentMatch && climateMatch;
    }).slice(0, 3);
  };

  const recommendations = showResults ? getRecommendations() : [];
  const bundlePrice = recommendations.reduce((sum, p) => sum + p.price, 0);
  const bundleDiscount = Math.round(bundlePrice * 0.85);

  const addBundle = () => {
    recommendations.forEach((p) => addToCart(p));
    closeQuiz();
    setTimeout(() => useStore.getState().toggleCart(), 300);
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers({});
    setShowResults(false);
    setDirection(1);
  };

  if (!isQuizOpen) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={closeQuiz}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="fixed inset-4 sm:inset-auto sm:top-1/2 sm:left-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:w-full sm:max-w-2xl sm:max-h-[85vh] bg-warm-50 rounded-2xl shadow-2xl z-50 overflow-hidden flex flex-col"
      >
        <div className="flex items-center justify-between p-6 border-b border-warm-200">
          <div className="flex items-center gap-3">
            {step > 0 && !showResults && (
              <button onClick={handleBack} className="p-2 hover:bg-warm-200 rounded-full transition-colors">
                <ChevronLeft size={18} className="text-slate-600" />
              </button>
            )}
            <div>
              <h3 className="font-serif text-xl font-medium text-slate-900">
                {showResults ? "Your Ritual" : "Find Your Ritual"}
              </h3>
              {!showResults && (
                <p className="text-xs text-slate-500 mt-0.5">Step {step + 1} of {questions.length}</p>
              )}
            </div>
          </div>
          <button onClick={closeQuiz} className="p-2 hover:bg-warm-200 rounded-full transition-colors">
            <X size={20} className="text-slate-600" />
          </button>
        </div>

        {!showResults && (
          <div className="px-6 pt-4">
            <div className="h-1 bg-warm-200 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-sage-500 rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${((step + 1) / questions.length) * 100}%` }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6">
          <AnimatePresence mode="wait" custom={direction}>
            {!showResults ? (
              <motion.div
                key={step}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="text-center mb-8">
                  <h4 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 mb-2">{questions[step].title}</h4>
                  <p className="text-slate-500">{questions[step].subtitle}</p>
                </div>

                <div className="grid sm:grid-cols-2 gap-3">
                  {questions[step].options.map((option) => {
                    const IconComponent = iconMap[option.icon] || Droplets;
                    const isSelected = answers[questions[step].id] === option.value;

                    return (
                      <motion.button
                        key={option.value}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleAnswer(option.value)}
                        className={`flex items-start gap-4 p-5 rounded-xl border-2 text-left transition-all ${
                          isSelected ? "border-sage-500 bg-sage-50" : "border-warm-200 bg-white hover:border-warm-300"
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                          isSelected ? "bg-sage-500 text-white" : "bg-warm-100 text-slate-500"
                        }`}>
                          <IconComponent size={18} />
                        </div>
                        <div>
                          <p className="font-medium text-slate-900">{option.label}</p>
                          <p className="text-sm text-slate-500 mt-0.5">{option.desc}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>
            ) : (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-sage-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Sparkles size={28} className="text-sage-600" />
                  </div>
                  <h4 className="font-serif text-2xl sm:text-3xl font-medium text-slate-900 mb-2">Your Personalized Ritual</h4>
                  <p className="text-slate-500">
                    Based on your {answers.skinType} skin, {answers.scent} preference, and {answers.climate} climate.
                  </p>
                </div>

                <div className="space-y-4 mb-8">
                  {recommendations.map((product, idx) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.15 }}
                      className="flex items-center gap-4 p-4 bg-white rounded-xl border border-warm-200"
                    >
                      <img src={product.image} alt={product.name} className="w-16 h-16 object-cover rounded-lg" />
                      <div className="flex-1">
                        <p className="font-medium text-slate-900">{product.name}</p>
                        <p className="text-sm text-slate-500">{product.category} · {product.size}</p>
                      </div>
                      <p className="font-serif text-lg font-medium text-slate-900">${product.price}</p>
                    </motion.div>
                  ))}

                  {recommendations.length === 0 && (
                    <div className="text-center py-8">
                      <p className="text-slate-500">We couldn't find a perfect match. Try adjusting your preferences.</p>
                      <button onClick={resetQuiz} className="mt-4 text-sage-600 font-medium hover:underline">Retake Quiz</button>
                    </div>
                  )}
                </div>

                {recommendations.length > 0 && (
                  <div className="bg-slate-900 text-warm-50 rounded-xl p-6 mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-warm-400">Bundle Total</span>
                      <span className="font-serif text-2xl font-medium">${bundleDiscount}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm mb-4">
                      <span className="text-warm-500 line-through">${bundlePrice}</span>
                      <span className="text-sage-300 font-medium">Save 15%</span>
                    </div>
                    <button
                      onClick={addBundle}
                      className="w-full flex items-center justify-center gap-2 py-3 bg-sage-500 hover:bg-sage-600 text-white font-medium rounded-lg transition-colors"
                    >
                      <ShoppingBag size={18} />
                      Add Bundle to Bag
                    </button>
                  </div>
                )}

                <button onClick={resetQuiz} className="w-full py-3 text-slate-600 font-medium hover:text-slate-900 transition-colors">
                  Start Over
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
