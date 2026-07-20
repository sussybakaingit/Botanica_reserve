"use client";

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  size: string;
  image: string;
  rating: number;
  reviews: number;
  scent: "floral" | "woody" | "citrus" | "fresh";
  skinType: string[];
  climate: string[];
  ingredients: string[];
  description?: string;
}

export interface Ingredient {
  name: string;
  origin: string;
  benefit: string;
  description: string;
  icon: string;
}

export interface Hotspot {
  id: string;
  x: number;
  y: number;
  ingredient: string;
  label: string;
}

export const PRODUCTS: Product[] = [
  {
    id: "br-001", name: "Lumière Serum", category: "Serum", price: 128, size: "30ml",
    image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&h=800&fit=crop",
    rating: 4.9, reviews: 284, scent: "floral",
    skinType: ["dry", "sensitive", "combination"],
    climate: ["temperate", "dry"],
    ingredients: ["hyaluronic-acid", "rose-otto", "vitamin-c"],
    description: "A weightless serum that delivers deep hydration while brightening and firming the skin.",
  },
  {
    id: "br-002", name: "Santal No. 7", category: "Eau de Parfum", price: 185, size: "50ml",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=800&fit=crop",
    rating: 4.8, reviews: 412, scent: "woody",
    skinType: ["all"], climate: ["all"],
    ingredients: ["sandalwood", "vetiver", "amber"],
    description: "A meditation in scent. Creamy Mysore sandalwood anchored by Haitian vetiver and fossilized amber resin.",
  },
  {
    id: "br-003", name: "Verdant Mist", category: "Face Mist", price: 48, size: "100ml",
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&h=800&fit=crop",
    rating: 4.7, reviews: 156, scent: "citrus",
    skinType: ["oily", "combination"],
    climate: ["humid", "tropical"],
    ingredients: ["neroli", "green-tea", "aloe-vera"],
    description: "An instant refresh for overheated or stressed skin. Japanese matcha green tea provides antioxidant protection.",
  },
  {
    id: "br-004", name: "Velvet Night Cream", category: "Moisturizer", price: 95, size: "50ml",
    image: "https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=600&h=800&fit=crop",
    rating: 4.9, reviews: 198, scent: "woody",
    skinType: ["dry", "mature"],
    climate: ["cold", "dry"],
    ingredients: ["shea-butter", "bakuchiol", "squalane"],
    description: "A rich, cocooning night cream that works while you sleep. Bakuchiol provides retinol-like results without irritation.",
  },
  {
    id: "br-005", name: "Rose de Grasse", category: "Eau de Parfum", price: 210, size: "50ml",
    image: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&h=800&fit=crop",
    rating: 4.9, reviews: 367, scent: "floral",
    skinType: ["all"], climate: ["all"],
    ingredients: ["rose-otto", "jasmine", "musk"],
    description: "The rose in its most absolute form. Over 800 hand-picked Damask roses yield a single gram of this precious oil.",
  },
  {
    id: "br-006", name: "Citrus Rêve", category: "Body Oil", price: 72, size: "120ml",
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&h=800&fit=crop",
    rating: 4.6, reviews: 89, scent: "citrus",
    skinType: ["all"], climate: ["all"],
    ingredients: ["bergamot", "grapefruit", "jojoba"],
    description: "A dry body oil that absorbs instantly, leaving skin luminous and delicately scented.",
  },
];

export const INGREDIENTS: Record<string, Ingredient> = {
  "hyaluronic-acid": { name: "Hyaluronic Acid", origin: "Laboratory, Switzerland", benefit: "Deep hydration & plumping", description: "A powerful humectant that holds up to 1000x its weight in water, drawing moisture deep into the skin layers.", icon: "Droplets" },
  "rose-otto": { name: "Rose Otto", origin: "Valley of Roses, Bulgaria", benefit: "Soothing & anti-inflammatory", description: "Steam-distilled from Damask roses at dawn. Contains over 300 natural compounds that calm redness and restore radiance.", icon: "Flower2" },
  "vitamin-c": { name: "Vitamin C (L-Ascorbic)", origin: "Kyoto, Japan", benefit: "Brightening & antioxidant", description: "Stabilized L-Ascorbic acid derived from Japanese yuzu. Fades hyperpigmentation and boosts collagen synthesis.", icon: "Sun" },
  sandalwood: { name: "Sandalwood", origin: "Mysore, India", benefit: "Grounding & centering", description: "Sustainably sourced from 30-year-old Santalum album trees. A warm, milky woody note that lingers for hours.", icon: "TreePine" },
  vetiver: { name: "Vetiver", origin: "Haiti", benefit: "Earthy depth", description: "Roots harvested by hand in the Haitian mountains. Smoky, earthy, and profoundly grounding.", icon: "TreePine" },
  amber: { name: "Amber Resin", origin: "Baltic Coast", benefit: "Warmth & longevity", description: "Fossilized tree resin aged over millions of years. Provides a warm, sweet base that anchors the entire fragrance.", icon: "Gem" },
  neroli: { name: "Neroli", origin: "Nerola, Italy", benefit: "Uplifting & clarifying", description: "Steam-distilled from bitter orange blossoms. A bright, honeyed floral that refreshes both skin and spirit.", icon: "Citrus" },
  "green-tea": { name: "Matcha Green Tea", origin: "Uji, Japan", benefit: "Antioxidant protection", description: "Ceremonial-grade matcha powder rich in EGCG catechins. Neutralizes free radicals and reduces inflammation.", icon: "Leaf" },
  "aloe-vera": { name: "Aloe Vera", origin: "Curaçao", benefit: "Cooling & healing", description: "Cold-pressed from organic aloe leaves. Instantly soothes sun-exposed or irritated skin with natural polysaccharides.", icon: "Droplets" },
  "shea-butter": { name: "Shea Butter", origin: "Tamale, Ghana", benefit: "Intensive nourishment", description: "Hand-processed by women's cooperatives in Northern Ghana. Rich in vitamins A and E for deep overnight repair.", icon: "Droplets" },
  bakuchiol: { name: "Bakuchiol", origin: "Rajasthan, India", benefit: "Gentle retinol alternative", description: "Extracted from Babchi seeds. Delivers retinol-like results without any irritation, redness, or photosensitivity.", icon: "Leaf" },
  squalane: { name: "Squalane", origin: "Sugarcane, Brazil", benefit: "Barrier repair", description: "Plant-derived from Brazilian sugarcane. Mimics skin's natural sebum to restore lipid barrier without clogging pores.", icon: "Droplets" },
  jasmine: { name: "Jasmine Grandiflorum", origin: "Grasse, France", benefit: "Aphrodisiac & calming", description: "Hand-picked at dawn in the fields of Grasse. Over 800 flowers yield just 1 gram of absolute.", icon: "Flower2" },
  musk: { name: "White Musk", origin: "Laboratory, Grasse", benefit: "Skin-like warmth", description: "Bio-identical musk molecules created in Grasse laboratories. Clean, skin-hugging warmth that feels like a second skin.", icon: "Heart" },
  bergamot: { name: "Bergamot", origin: "Calabria, Italy", benefit: "Mood elevation", description: "Cold-pressed from the rind of Calabrian bergamot oranges. Bright, slightly bitter, and instantly uplifting.", icon: "Citrus" },
  grapefruit: { name: "Pink Grapefruit", origin: "Florida, USA", benefit: "Energizing & toning", description: "Expressed from sun-ripened Florida grapefruits. Packed with vitamin C and natural astringent properties.", icon: "Citrus" },
  jojoba: { name: "Jojoba Oil", origin: "Sonoran Desert, Arizona", benefit: "Balancing & moisturizing", description: "Cold-pressed from desert-grown jojoba seeds. Structurally similar to human sebum for universal compatibility.", icon: "Droplets" },
};

export const HOTSPOTS: Hotspot[] = [
  { id: "hs-1", x: 35, y: 28, ingredient: "rose-otto", label: "Rose Otto" },
  { id: "hs-2", x: 62, y: 45, ingredient: "sandalwood", label: "Sandalwood" },
  { id: "hs-3", x: 48, y: 68, ingredient: "amber", label: "Amber Resin" },
];

export const FREE_SHIPPING_THRESHOLD = 150;
