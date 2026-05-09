/**
 * Seeds demo categories and products.
 *
 * Usage:
 *   npm run seed:demo
 *
 * Environment:
 *   - MONGODB_URI (required)
 */
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { connectDB } from "../src/lib/db/mongoose";
import { Category } from "../src/models/Category";
import { Product } from "../src/models/Product";

const LOG = "[seed:demo]";

type SeedCategory = {
  name: string;
  nameAr: string;
  slug: string;
  description: string;
  descriptionAr: string;
};

type SeedProduct = {
  name: string;
  nameAr: string;
  slug: string;
  description: string;
  descriptionAr: string;
  price: number;
  stock: number;
  categorySlug: string;
  images: string[];
};

const CATEGORIES: SeedCategory[] = [
  {
    name: "Electronics",
    nameAr: "إلكترونيات",
    slug: "electronics",
    description: "Devices and accessories.",
    descriptionAr: "أجهزة وإكسسوارات تقنية.",
  },
  {
    name: "Home",
    nameAr: "المنزل",
    slug: "home",
    description: "Household essentials and decor.",
    descriptionAr: "مستلزمات المنزل والديكور.",
  },
  {
    name: "Fitness",
    nameAr: "اللياقة",
    slug: "fitness",
    description: "Workout and active lifestyle products.",
    descriptionAr: "منتجات التمارين ونمط الحياة النشط.",
  },
];

const PRODUCTS: SeedProduct[] = [
  {
    name: "Noise-Cancel Headphones",
    nameAr: "سماعات عزل الضوضاء",
    slug: "noise-cancel-headphones",
    description: "Wireless over-ear headphones with active noise cancellation.",
    descriptionAr: "سماعات لاسلكية فوق الأذن بعزل ضوضاء نشط.",
    price: 129.99,
    stock: 40,
    categorySlug: "electronics",
    images: [
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=60",
    ],
  },
  {
    name: "Portable Bluetooth Speaker",
    nameAr: "سماعة بلوتوث محمولة",
    slug: "portable-bluetooth-speaker",
    description: "Water-resistant speaker with deep bass and long battery life.",
    descriptionAr: "سماعة مقاومة للماء بصوت جهير قوي وبطارية طويلة.",
    price: 69.99,
    stock: 55,
    categorySlug: "electronics",
    images: [
      "https://images.unsplash.com/photo-1589003077984-894e133dabab?auto=format&fit=crop&w=800&q=60",
    ],
  },
  {
    name: "Ergonomic Desk Lamp",
    nameAr: "مصباح مكتب مريح",
    slug: "ergonomic-desk-lamp",
    description: "LED desk lamp with adjustable color temperature.",
    descriptionAr: "مصباح مكتب LED بحرارة لون قابلة للتعديل.",
    price: 39.99,
    stock: 65,
    categorySlug: "home",
    images: [
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=800&q=60",
    ],
  },
  {
    name: "Memory Foam Pillow",
    nameAr: "وسادة فوم الذاكرة",
    slug: "memory-foam-pillow",
    description: "Breathable memory foam pillow for better sleep posture.",
    descriptionAr: "وسادة فوم ذاكرة قابلة للتنفس لدعم نوم أفضل.",
    price: 34.5,
    stock: 80,
    categorySlug: "home",
    images: [
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=60",
    ],
  },
  {
    name: "Yoga Mat Pro",
    nameAr: "بساط يوغا احترافي",
    slug: "yoga-mat-pro",
    description: "Non-slip, high-density mat suitable for all workouts.",
    descriptionAr: "بساط عالي الكثافة مانع للانزلاق مناسب لكل التمارين.",
    price: 29.99,
    stock: 70,
    categorySlug: "fitness",
    images: [
      "https://images.unsplash.com/photo-1593811167562-9cef47bfc4d7?auto=format&fit=crop&w=800&q=60",
    ],
  },
  {
    name: "Adjustable Dumbbell Set",
    nameAr: "طقم دامبل قابل للتعديل",
    slug: "adjustable-dumbbell-set",
    description: "Compact adjustable dumbbells for home training.",
    descriptionAr: "أوزان دامبل مدمجة قابلة للتعديل للتمرين المنزلي.",
    price: 149,
    stock: 24,
    categorySlug: "fitness",
    images: [
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&w=800&q=60",
    ],
  },
];

function loadEnv(): void {
  const root = process.cwd();
  const envFile = path.join(root, ".env");
  const envLocal = path.join(root, ".env.local");
  if (fs.existsSync(envFile)) dotenv.config({ path: envFile, override: true });
  if (fs.existsSync(envLocal)) dotenv.config({ path: envLocal, override: true });
}

async function seedCategories(): Promise<Map<string, string>> {
  console.log(`${LOG} Seeding categories...`);
  const map = new Map<string, string>();
  for (const cat of CATEGORIES) {
    const doc = await Category.findOneAndUpdate(
      { slug: cat.slug },
      {
        $set: {
          name: cat.name,
          description: cat.description,
          nameI18n: { en: cat.name, ar: cat.nameAr },
          descriptionI18n: { en: cat.description, ar: cat.descriptionAr },
        },
        $setOnInsert: {
          slug: cat.slug,
        },
      },
      { upsert: true, returnDocument: "after", setDefaultsOnInsert: true },
    ).select("_id slug");
    if (doc?._id) {
      map.set(cat.slug, doc._id.toString());
      console.log(`${LOG}   category ready: ${cat.slug}`);
    }
  }
  return map;
}

async function seedProducts(categoryIds: Map<string, string>): Promise<void> {
  console.log(`${LOG} Seeding products...`);
  for (const item of PRODUCTS) {
    const categoryId = categoryIds.get(item.categorySlug);
    if (!categoryId) {
      console.warn(`${LOG}   skipped product ${item.slug} (missing category link)`);
      continue;
    }
    await Product.findOneAndUpdate(
      { slug: item.slug },
      {
        $set: {
          name: item.name,
          description: item.description,
          nameI18n: { en: item.name, ar: item.nameAr },
          descriptionI18n: { en: item.description, ar: item.descriptionAr },
          price: item.price,
          stock: item.stock,
          categoryId,
          sellerId: null,
          images: item.images,
          imageUrl: item.images[0] ?? "",
          isActive: true,
        },
        $setOnInsert: {
          slug: item.slug,
        },
      },
      { upsert: true, setDefaultsOnInsert: true },
    );
    console.log(`${LOG}   product ready: ${item.slug}`);
  }
}

async function main(): Promise<void> {
  loadEnv();
  if (!process.env.MONGODB_URI?.trim()) {
    throw new Error("MONGODB_URI is required in .env or .env.local");
  }
  await connectDB();
  const categoryIds = await seedCategories();
  await seedProducts(categoryIds);
  console.log(`${LOG} Done.`);
}

let exitCode = 0;
main()
  .catch((error) => {
    exitCode = 1;
    console.error(`${LOG} Failed:`, error);
  })
  .finally(async () => {
    await mongoose.disconnect().catch(() => undefined);
    process.exit(exitCode);
  });
