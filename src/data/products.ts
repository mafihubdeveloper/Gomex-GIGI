import heroProduct from "@/assets/hero-product.jpg";
import productFront from "@/assets/product-front.jpg";
import lifestyleOffice from "@/assets/lifestyle-office.jpg";
import lifestyleOutdoor from "@/assets/lifestyle-outdoor.jpg";
import gomexStandardBlack from "@/assets/gomex-standard-black.png";
import gomexStandardLightblue from "@/assets/gomex-standard-lightblue.png";
import gomexStandardPurple from "@/assets/gomex-standard-purple.png";
import gomexProCharcoal from "@/assets/gomex-pro-charcoal.png";
import gomexProWhite from "@/assets/gomex-pro-white.png";
import gomexProGreen from "@/assets/gomex-pro-green.png";
import gomexProPink from "@/assets/gomex-pro-pink.png";
import gomexChillGreen from "@/assets/gomex-chill-green.png";
import gomexChillGrey from "@/assets/gomex-chill-grey.png";
import gomexChillCharcoal from "@/assets/gomex-chill-charcoal.png";
import gomexChillNavy from "@/assets/gomex-chill-navy.png";

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  originalPrice?: number;
  images: string[];
  sizes: { label: string; capacity: string; price: number }[];
  colors: { name: string; hex: string }[];
  rating: number;
  reviewCount: number;
  description: string;
  features: string[];
  specs: Record<string, string>;
  inStock: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  body: string;
  verified: boolean;
  helpful: number;
}

export const products: Product[] = [
  {
    id: "gomex-standard",
    name: "Gomex Standard",
    subtitle: "Smart Thermal Lunch Box",
    price: 1949.99,
    originalPrice: 1999.99,
    images: [productFront, gomexStandardBlack, gomexStandardLightblue, gomexStandardPurple],
    sizes: [
      { label: "Standard", capacity: "1.0L", price: 89.99 },
      { label: "Large", capacity: "1.5L", price: 109.99 },
      { label: "XL", capacity: "2.0L", price: 129.99 },
    ],
    colors: [
      { name: "Pearl White", hex: "#F5F0EB" },
      { name: "Charcoal", hex: "#3A3A3A" },
      { name: "Sage Green", hex: "#A8B5A0" },
    ],
    rating: 4.7,
    reviewCount: 342,
    description: "The Gomex Smart Thermal Lunch Box features dual heating and cooling technology, keeping your meals at the perfect temperature for up to 12 hours. Built with food-grade stainless steel and a precision digital display.",
    features: [
      "Dual heating (up to 80°C) & cooling (down to 4°C)",
      "12-hour rechargeable battery life",
      "Food-grade 304 stainless steel interior",
      "Digital LED temperature display",
      "USB-C fast charging",
      "BPA-free & leak-proof seal",
      "Dishwasher-safe inner container",
      "Smart auto-shutoff safety feature",
    ],
    specs: {
      "Heating Range": "40°C – 80°C",
      "Cooling Range": "4°C – 15°C",
      "Battery Life": "Up to 12 hours",
      "Charging": "USB-C, 2.5hr full charge",
      "Material": "304 Stainless Steel + BPA-Free PP",
      "Weight": "680g (Standard)",
      "Dimensions": "20 × 14 × 12 cm",
      "Safety": "Auto-shutoff, overheat protection",
      "Warranty": "2 Years",
    },
    inStock: true,
  },
  {
    id: "gomex-pro",
    name: "Gomex Pro",
    subtitle: "Dual-Compartment Smart Box",
    price: 2699.99,
    originalPrice: 2999.99,
    images: [gomexProCharcoal, gomexProWhite, gomexProGreen, gomexProPink],
    sizes: [
      { label: "Standard", capacity: "1.5L (2×0.75L)", price: 139.99 },
      { label: "Large", capacity: "2.0L (2×1.0L)", price: 159.99 },
    ],
    colors: [
      { name: "Charcoal", hex: "#5A5A5A" },
      { name: "Pearl White", hex: "#F5F0EB" },
      { name: "Sage Green", hex: "#8FA880" },
      { name: "Blush Pink", hex: "#E8C4B8" },
    ],
    rating: 4.9,
    reviewCount: 128,
    description: "The Gomex Pro features two independent compartments — heat one, cool the other. Perfect for full meals with a warm entrée and a cold salad or dessert. Premium build with app connectivity.",
    features: [
      "Dual independent compartments",
      "Heat & cool simultaneously",
      "14-hour extended battery",
      "Bluetooth app control",
      "Premium stainless steel build",
      "Smart scheduling & presets",
      "Leak-proof vacuum seal",
      "Includes carrying case",
    ],
    specs: {
      "Heating Range": "40°C – 85°C",
      "Cooling Range": "2°C – 15°C",
      "Battery Life": "Up to 14 hours",
      "Charging": "USB-C, 3hr full charge",
      "Material": "316 Stainless Steel + BPA-Free Tritan",
      "Weight": "920g (Standard)",
      "Dimensions": "24 × 16 × 14 cm",
      "Connectivity": "Bluetooth 5.0",
      "Warranty": "3 Years",
    },
    inStock: true,
  },
  {
    id: "gomex-mini",
    name: "Gomex Mini",
    subtitle: "Compact Smart Container",
    price: 1700.49,
    images: [lifestyleOffice, productFront, heroProduct, lifestyleOutdoor],
    sizes: [
      { label: "Mini", capacity: "0.5L", price: 59.99 },
      { label: "Standard", capacity: "0.75L", price: 69.99 },
    ],
    colors: [
      { name: "Blush Pink", hex: "#E8C4B8" },
      { name: "Pearl White", hex: "#F5F0EB" },
      { name: "Sky Blue", hex: "#B8D4E3" },
    ],
    rating: 4.5,
    reviewCount: 89,
    description: "The Gomex Mini is perfect for soups, snacks, and small portions. Ultra-portable with 8 hours of temperature control — ideal for students and on-the-go lifestyles.",
    features: [
      "Ultra-compact & lightweight",
      "Heating up to 75°C",
      "Cooling down to 6°C",
      "8-hour battery life",
      "One-touch temperature control",
      "Spill-proof lid design",
      "USB-C charging",
      "Available in fun colors",
    ],
    specs: {
      "Heating Range": "40°C – 75°C",
      "Cooling Range": "6°C – 15°C",
      "Battery Life": "Up to 8 hours",
      "Charging": "USB-C, 1.5hr full charge",
      "Material": "304 Stainless Steel + BPA-Free PP",
      "Weight": "420g (Mini)",
      "Dimensions": "14 × 10 × 10 cm",
      "Safety": "Auto-shutoff",
      "Warranty": "1 Year",
    },
    inStock: true,
  },
  {
    id: "gomex-chill",
    name: "Gomex Chill",
    subtitle: "Dual-Zone Smart Cooler Box",
    price: 1999.99,
    originalPrice: 2499.99,
    images: [gomexChillCharcoal, gomexChillNavy, gomexChillGrey, gomexChillGreen],
    sizes: [
      { label: "Standard", capacity: "6L", price: 1950.00 },
    ],
    colors: [
      { name: "Deep Charcoal", hex: "#3A3F47" },
      { name: "Navy Blue", hex: "#2B3A5C" },
      { name: "Slate Grey", hex: "#6B7B8D" },
      { name: "Forest Green", hex: "#4A6B4A" },
    ],
    rating: 4.8,
    reviewCount: 64,
    description: "The Gomex Chill is a dual-zone smart cooler box with simultaneous cooling and warming compartments. Keep drinks ice-cold at 5°C while warming snacks at 55°C — perfect for road trips, picnics, and outdoor events.",
    features: [
      "Dual-zone: cool (5°C) & warm (55°C) simultaneously",
      "Fits bottles, cans & snacks",
      "Digital LED temperature display",
      "Portable & lightweight design",
      "USB-C rechargeable battery",
      "Food-grade interior lining",
      "Leak-proof sealed compartments",
      "One-touch smart controls",
    ],
    specs: {
      "Cooling Zone": "5°C",
      "Warming Zone": "55°C",
      "Capacity": "6 Litres",
      "Charging": "USB-C",
      "Material": "ABS Shell + Food-Grade Interior",
      "Weight": "1.2kg",
      "Dimensions": "30 × 20 × 15 cm",
      "Safety": "Auto-shutoff, overheat protection",
      "Warranty": "1 Year",
    },
    inStock: true,
  },
];

export const reviews: Review[] = [
  {
    id: "r1",
    author: "Sarah M.",
    rating: 5,
    date: "2026-01-15",
    title: "Game changer for work lunches!",
    body: "I work on construction sites and this is the best investment I've made. Hot meals every day, no microwave needed. The battery lasts my entire shift.",
    verified: true,
    helpful: 47,
  },
  {
    id: "r2",
    author: "James T.",
    rating: 5,
    date: "2026-01-08",
    title: "Perfect for meal prep",
    body: "I prep my meals on Sunday and the Gomex keeps everything at the right temp. The cooling feature is great for salads and fruit. Premium build quality.",
    verified: true,
    helpful: 32,
  },
  {
    id: "r3",
    author: "Maria L.",
    rating: 4,
    date: "2025-12-28",
    title: "Love it, wish it was slightly bigger",
    body: "The heating and cooling works flawlessly. Only reason for 4 stars is I wish the standard size was a bit larger. Ended up ordering the large too!",
    verified: true,
    helpful: 21,
  },
  {
    id: "r4",
    author: "David K.",
    rating: 5,
    date: "2025-12-20",
    title: "Incredible technology in a lunch box",
    body: "As an engineer, I appreciate the build quality. USB-C charging, digital display, stainless steel interior — this is a proper tech product. Highly recommended.",
    verified: true,
    helpful: 56,
  },
  {
    id: "r5",
    author: "Emma R.",
    rating: 4,
    date: "2025-12-15",
    title: "My kid loves it for school",
    body: "Bought the Mini for my daughter. She actually eats her lunch now because it stays warm. Easy to clean and very durable. Great product!",
    verified: false,
    helpful: 18,
  },
];
