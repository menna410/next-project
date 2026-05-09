import mongoose from "mongoose";
import { getProductRatingStats } from "@/account/queries";
import { connectDB } from "@/lib/db/mongoose";
import type { AppLocale } from "@/lib/i18n";
import { pickLocalizedText } from "@/lib/i18n/localize";
import { Product } from "@/models/Product";
import type { ProductListFilters } from "@/products/filter";
import { buildProductListFilter } from "@/products/filter";
import { getProductImages, primaryImage } from "@/products/images";

export type ProductCategorySummary = {
  id: string;
  name: string;
  slug: string;
} | null;

export type ProductListItem = {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  /** All image URLs */
  images: string[];
  /** First image (legacy field name for cart/wishlist) */
  imageUrl: string;
  stock: number;
  category: ProductCategorySummary;
  nameAr?: string;
  descriptionAr?: string;
};

function mapCategory(
  raw: unknown,
  locale: AppLocale,
): ProductCategorySummary {
  if (
    raw &&
    typeof raw === "object" &&
    "_id" in raw &&
    "name" in raw &&
    "slug" in raw
  ) {
    const c = raw as {
      _id: { toString(): string };
      name: string;
      slug: string;
      nameI18n?: { en?: string; ar?: string };
    };
    return {
      id: c._id.toString(),
      name: pickLocalizedText(c.nameI18n, locale, c.name),
      slug: c.slug,
    };
  }
  return null;
}

function mapProductDoc(p: {
  _id: { toString(): string };
  name: string;
  slug: string;
  description?: string;
  price: number;
  images?: string[];
  imageUrl?: string;
  stock: number;
  categoryId?: unknown;
  nameI18n?: { en?: string; ar?: string };
  descriptionI18n?: { en?: string; ar?: string };
}, locale: AppLocale): ProductListItem {
  const images = getProductImages(p);
  return {
    id: p._id.toString(),
    name: pickLocalizedText(p.nameI18n, locale, p.name),
    slug: p.slug,
    description: pickLocalizedText(p.descriptionI18n, locale, p.description ?? ""),
    price: p.price,
    images,
    imageUrl: primaryImage(p),
    stock: p.stock,
    category: mapCategory(p.categoryId, locale),
    nameAr: p.nameI18n?.ar?.trim() || undefined,
    descriptionAr: p.descriptionI18n?.ar?.trim() || undefined,
  };
}

export async function listProductsFiltered(
  filters: ProductListFilters,
  locale: AppLocale = "en",
): Promise<ProductListItem[]> {
  await connectDB();
  const mongoFilter = await buildProductListFilter(filters);
  const docs = await Product.find(mongoFilter)
    .populate("categoryId", "name slug")
    .sort({ createdAt: -1 })
    .lean();
  return docs.map((p) =>
    mapProductDoc(
      p as Parameters<typeof mapProductDoc>[0],
      locale,
    ),
  );
}

/** @deprecated use listProductsFiltered */
export async function getActiveProducts(): Promise<ProductListItem[]> {
  return listProductsFiltered({});
}

export async function getProductBySlug(
  slug: string,
  locale: AppLocale = "en",
): Promise<ProductListItem | null> {
  await connectDB();
  const p = await Product.findOne({ slug, isActive: true })
    .populate("categoryId", "name slug")
    .lean();
  if (!p) return null;
  return mapProductDoc(p as Parameters<typeof mapProductDoc>[0], locale);
}

export type ProductDetail = ProductListItem & {
  avgRating: number | null;
  reviewCount: number;
};

export async function getProductDetailBySlug(
  slug: string,
  locale: AppLocale = "en",
): Promise<ProductDetail | null> {
  const base = await getProductBySlug(slug, locale);
  if (!base) return null;
  const stats = await getProductRatingStats(base.id);
  return {
    ...base,
    avgRating: stats.avg,
    reviewCount: stats.count,
  };
}

export type ProductStaffItem = ProductListItem & {
  isActive: boolean;
  sellerId?: string;
};

export async function getProductStaffById(
  id: string,
  locale: AppLocale = "en",
): Promise<ProductStaffItem | null> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const p = await Product.findById(id)
    .populate("categoryId", "name slug")
    .lean();
  if (!p) return null;
  const base = mapProductDoc(p as Parameters<typeof mapProductDoc>[0], locale);
  return {
    ...base,
    isActive: Boolean((p as { isActive?: boolean }).isActive),
    sellerId:
      (p as { sellerId?: { toString(): string } | null }).sellerId?.toString() ??
      undefined,
  };
}

export async function listProductsStaff(locale: AppLocale = "en"): Promise<ProductStaffItem[]> {
  await connectDB();
  const docs = await Product.find()
    .populate("categoryId", "name slug")
    .sort({ updatedAt: -1 })
    .lean();
  return docs.map((p) => ({
    ...mapProductDoc(p as Parameters<typeof mapProductDoc>[0], locale),
    isActive: Boolean((p as { isActive?: boolean }).isActive),
    sellerId:
      (p as { sellerId?: { toString(): string } | null }).sellerId?.toString() ??
      undefined,
  }));
}

export async function listProductsForSeller(
  sellerId: string,
  locale: AppLocale = "en",
): Promise<ProductStaffItem[]> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(sellerId)) return [];
  const docs = await Product.find({
    sellerId: new mongoose.Types.ObjectId(sellerId),
  })
    .populate("categoryId", "name slug")
    .sort({ updatedAt: -1 })
    .lean();
  return docs.map((p) => ({
    ...mapProductDoc(p as Parameters<typeof mapProductDoc>[0], locale),
    isActive: Boolean((p as { isActive?: boolean }).isActive),
    sellerId:
      (p as { sellerId?: { toString(): string } | null }).sellerId?.toString() ??
      undefined,
  }));
}
