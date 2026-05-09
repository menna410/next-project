import { connectDB } from "@/lib/db/mongoose";
import type { AppLocale } from "@/lib/i18n";
import { pickLocalizedText } from "@/lib/i18n/localize";
import { Category } from "@/models/Category";

export type CategoryListItem = {
  id: string;
  name: string;
  slug: string;
  description: string;
};

export async function listCategories(locale: AppLocale = "en"): Promise<CategoryListItem[]> {
  await connectDB();
  const docs = await Category.find().sort({ name: 1 }).lean();
  return docs.map((c) => ({
    id: c._id.toString(),
    name: pickLocalizedText(c.nameI18n as { en?: string; ar?: string } | undefined, locale, c.name),
    slug: c.slug,
    description: pickLocalizedText(
      c.descriptionI18n as { en?: string; ar?: string } | undefined,
      locale,
      c.description ?? "",
    ),
  }));
}

export async function getCategoryBySlug(
  slug: string,
  locale: AppLocale = "en",
): Promise<CategoryListItem | null> {
  await connectDB();
  const c = await Category.findOne({ slug: slug.toLowerCase() }).lean();
  if (!c) return null;
  return {
    id: c._id.toString(),
    name: pickLocalizedText(c.nameI18n as { en?: string; ar?: string } | undefined, locale, c.name),
    slug: c.slug,
    description: pickLocalizedText(
      c.descriptionI18n as { en?: string; ar?: string } | undefined,
      locale,
      c.description ?? "",
    ),
  };
}
