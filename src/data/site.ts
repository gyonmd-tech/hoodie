import { MockOrder, Product } from "../types";
import { COLLECTION_PRODUCTS, HERO_IMAGES } from "./products";

const detailById: Record<string, Partial<Product>> = {
  "prod-1": {
    slug: "urban-uniform-earth-hoodie",
    collection: "Core Uniforms",
    fit: "Relaxed box fit with dropped shoulder",
    stock: { S: 3, M: 6, L: 4, XL: 2 },
    materials: [
      "420 GSM loopback cotton",
      "Double-layer hood",
      "Ribbed cuffs and hem",
    ],
    measurements: ["Chest 124 cm", "Length 70 cm", "Sleeve 61 cm"],
    care: ["Cold wash inside out", "Dry flat", "Do not bleach"],
  },
  "prod-2": {
    slug: "urban-renewal-graphic-hoodie",
    collection: "Graphic Studies",
    fit: "Oversized unisex fit",
    stock: { S: 2, M: 4, L: 3, XL: 1 },
    materials: [
      "460 GSM brushed fleece",
      "Water-based back print",
      "Enzyme wash",
    ],
    measurements: ["Chest 128 cm", "Length 73 cm", "Sleeve 63 cm"],
    care: ["Cold wash inside out", "Do not iron print", "Line dry"],
  },
  "prod-3": {
    slug: "choose-happy-cobalt-hoodie",
    collection: "Graphic Studies",
    fit: "Relaxed drop-shoulder fit",
    stock: { S: 0, M: 3, L: 4, XL: 2 },
    materials: [
      "440 GSM cotton fleece",
      "High-density typography print",
      "Reinforced neck tape",
    ],
    measurements: ["Chest 126 cm", "Length 72 cm", "Sleeve 62 cm"],
    care: ["Cold wash", "Wash with similar colours", "Dry in shade"],
  },
  "prod-4": {
    slug: "clean-essential-cream-hoodie",
    collection: "Core Uniforms",
    fit: "Architectural relaxed fit",
    stock: { S: 2, M: 5, L: 3, XL: 1 },
    materials: [
      "480 GSM cotton fleece",
      "Drawcord-free double hood",
      "Flatlock seams",
    ],
    measurements: ["Chest 122 cm", "Length 69 cm", "Sleeve 60 cm"],
    care: ["Gentle cold wash", "Dry flat", "Steam only"],
  },
  "prod-5": {
    slug: "brutalist-caps-trio",
    collection: "Utility Objects",
    fit: "Adjustable low crown",
    stock: { "ONE SIZE": 7 },
    materials: [
      "Heavy cotton twill",
      "Antique brass closure",
      "Tonal embroidery",
    ],
    measurements: ["Crown 11 cm", "Adjustable 54–61 cm"],
    care: ["Spot clean only", "Air dry"],
  },
  "prod-6": {
    slug: "industrial-canvas-utility-tote",
    collection: "Utility Objects",
    fit: "Daily carry / one size",
    stock: { "ONE SIZE": 5 },
    materials: [
      "16oz organic duck canvas",
      "Reinforced base",
      "Interior zip pocket",
    ],
    measurements: ["Width 44 cm", "Height 38 cm", "Handle drop 28 cm"],
    care: ["Spot clean", "Do not machine dry"],
  },
  "prod-7": {
    slug: "tokyo-underground-skull-hoodie",
    collection: "Winter System 04",
    fit: "Heavy oversized winter fit",
    stock: { M: 2, L: 3, XL: 1 },
    materials: [
      "520 GSM thermal fleece",
      "Woven graphic panel",
      "Water-resistant pocketing",
    ],
    measurements: ["Chest 132 cm", "Length 76 cm", "Sleeve 65 cm"],
    care: ["Professional gentle wash", "Do not tumble dry"],
  },
  "prod-8": {
    slug: "monochrome-low-top-court",
    collection: "Ground Objects",
    fit: "True to size; choose up for wide feet",
    stock: { "39": 1, "40": 2, "41": 3, "42": 3, "43": 2, "44": 1 },
    materials: [
      "Full-grain calf leather",
      "Vulcanised rubber sole",
      "Cotton drill lining",
    ],
    measurements: ["EU sizing 39–44", "Low-profile court last"],
    care: ["Wipe with soft cloth", "Use neutral leather balm"],
  },
};

export const CATALOG_PRODUCTS: Product[] = COLLECTION_PRODUCTS.map(
  (product, index) => ({
    ...product,
    ...detailById[product.id],
    images: [
      product.image,
      HERO_IMAGES[index % HERO_IMAGES.length].src,
      COLLECTION_PRODUCTS[(index + 2) % COLLECTION_PRODUCTS.length].image,
    ],
  }),
);

export const COLLECTIONS = [
  {
    slug: "core-uniforms",
    name: "Core Uniforms",
    code: "SYSTEM 01",
    copy: "Weight, proportion, and restraint—the pieces that make repetition feel intentional.",
    image: CATALOG_PRODUCTS[0].image,
  },
  {
    slug: "graphic-studies",
    name: "Graphic Studies",
    code: "SYSTEM 02",
    copy: "Typography and colour built into heavyweight silhouettes, never added as decoration.",
    image: CATALOG_PRODUCTS[2].image,
  },
  {
    slug: "winter-system-04",
    name: "Winter System 04",
    code: "DROP 04",
    copy: "Thermal weight and modular protection for streets that do not slow down with the weather.",
    image: CATALOG_PRODUCTS[6].image,
  },
  {
    slug: "utility-objects",
    name: "Utility Objects",
    code: "OBJECTS 03",
    copy: "Caps, carry systems, and ground pieces designed to finish the uniform without noise.",
    image: CATALOG_PRODUCTS[5].image,
  },
];

export const LOOKBOOKS = [
  {
    slug: "weight-and-space",
    title: "Weight & Space",
    issue: "Issue 06",
    season: "Spring / Summer 2026",
    image: HERO_IMAGES[0].src,
    copy: "A study of heavy cotton, negative space, and the confidence of repeating one silhouette well.",
    productIds: ["prod-1", "prod-4", "prod-5"],
  },
  {
    slug: "concrete-winter",
    title: "Concrete Winter",
    issue: "Issue 05",
    season: "Autumn / Winter 2026",
    image: HERO_IMAGES[1].src,
    copy: "Thermal layers and hard surfaces, photographed where the city holds onto the cold.",
    productIds: ["prod-7", "prod-8", "prod-6"],
  },
  {
    slug: "type-in-motion",
    title: "Type in Motion",
    issue: "Study 04",
    season: "Street Division 2026",
    image: HERO_IMAGES[2].src,
    copy: "Graphic garments tested through movement, distance, and the visual noise of the street.",
    productIds: ["prod-2", "prod-3", "prod-7"],
  },
];

export const JOURNAL_POSTS = [
  {
    slug: "why-fabric-weight-matters",
    title: "Why fabric weight changes everything",
    category: "Construction",
    date: "18 Aug 2026",
    image: CATALOG_PRODUCTS[3].image,
    excerpt:
      "GSM affects drape, warmth, recovery, and how a hoodie carries volume over years of wear.",
  },
  {
    slug: "building-a-repeatable-uniform",
    title: "Building a repeatable uniform",
    category: "Field Notes",
    date: "04 Aug 2026",
    image: HERO_IMAGES[0].src,
    excerpt:
      "A practical system for choosing fewer pieces without making every day look the same.",
  },
  {
    slug: "care-for-heavy-cotton",
    title: "Care for heavy cotton",
    category: "Care System",
    date: "22 Jul 2026",
    image: CATALOG_PRODUCTS[1].image,
    excerpt:
      "Keep structure, colour, and print intact while allowing the garment to age honestly.",
  },
];

export const MOCK_ORDERS: MockOrder[] = [
  {
    id: "HD-260826-1042",
    date: "26 Aug 2026",
    status: "Processing",
    total: 64.98,
    items: 2,
    customer: "Mika Tan",
  },
  {
    id: "HD-240826-0998",
    date: "24 Aug 2026",
    status: "Shipped",
    total: 29.99,
    items: 1,
    customer: "Noah Kim",
  },
  {
    id: "HD-180826-0921",
    date: "18 Aug 2026",
    status: "Delivered",
    total: 74.98,
    items: 2,
    customer: "Avery Chen",
  },
  {
    id: "HD-160826-0877",
    date: "16 Aug 2026",
    status: "Awaiting Payment",
    total: 20.99,
    items: 1,
    customer: "Sora Malik",
  },
];

export const formatPrice = (value: number) => `$${value.toFixed(2)}`;
