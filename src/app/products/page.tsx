import Link from "next/link";
import { listCategories } from "@/categories/queries";
import { listProductsFiltered } from "@/products/queries";
import { parsePriceParam } from "@/products/filter";
import { EmptyState } from "@/components/ui/empty-state";
import { ProductListingCard } from "@/components/product-listing-card";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: {
    q?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    inStockOnly?: string;
  };
}) {
  const locale = getLocaleFromCookieServer();
  const t = getDictionary(locale);
  const q = searchParams.q ?? undefined;
  const category = searchParams.category ?? "all";
  const minPrice = parsePriceParam(searchParams.minPrice);
  const maxPrice = parsePriceParam(searchParams.maxPrice);
  const inStockOnly =
    searchParams.inStockOnly === "1" || searchParams.inStockOnly === "true";

  const [products, categories] = await Promise.all([
    listProductsFiltered(
      {
      q,
      categorySlug: category === "all" ? undefined : category,
      minPrice,
      maxPrice,
      inStockOnly,
      },
      locale,
    ),
    listCategories(locale),
  ]);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
        {t.catalog.title}
      </h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
        {t.catalog.intro}
      </p>

      <form
        method="get"
        className="mt-10 grid gap-4 rounded-2xl border border-border bg-card p-5 shadow-card fade-up md:grid-cols-2 lg:grid-cols-5"
      >
        <label className="flex flex-col gap-1.5 text-xs font-medium text-muted lg:col-span-2">
          <span className="text-foreground">{t.catalog.searchLabel}</span>
          <input
            name="q"
            defaultValue={q ?? ""}
            placeholder={t.catalog.searchPlaceholder}
            className="min-h-11 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-medium text-muted">
          <span className="text-foreground">{t.catalog.category}</span>
          <select
            name="category"
            defaultValue={category}
            className="min-h-11 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground"
          >
            <option value="all">{t.catalog.allCategories}</option>
            <option value="uncategorized">{t.catalog.uncategorized}</option>
            {categories.map((c) => (
              <option key={c.id} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-medium text-muted">
          <span className="text-foreground">{t.catalog.minPrice}</span>
          <input
            name="minPrice"
            type="number"
            min={0}
            step="0.01"
            defaultValue={searchParams.minPrice ?? ""}
            placeholder={t.catalog.pricePlaceholder}
            className="min-h-11 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground"
          />
        </label>
        <label className="flex flex-col gap-1.5 text-xs font-medium text-muted">
          <span className="text-foreground">{t.catalog.maxPrice}</span>
          <input
            name="maxPrice"
            type="number"
            min={0}
            step="0.01"
            defaultValue={searchParams.maxPrice ?? ""}
            className="min-h-11 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground"
          />
        </label>
        <label className="flex items-center gap-2 self-end pb-2 text-sm text-foreground">
          <input
            name="inStockOnly"
            type="checkbox"
            value="1"
            defaultChecked={inStockOnly}
            className="h-4 w-4 rounded border-input"
          />
          {t.productDetail.inStock}
        </label>
        <div className="flex flex-wrap items-end gap-3 md:col-span-2 lg:col-span-5">
          <button
            type="submit"
            className="btn-primary px-5"
          >
            {t.catalog.apply}
          </button>
          <Link
            href="/products"
            className="btn-secondary px-5"
          >
            {t.catalog.clear}
          </Link>
        </div>
      </form>

      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => (
          <li key={p.id} className="h-full">
            <ProductListingCard
              product={p}
              uncategorizedLabel={t.catalog.uncategorized}
              inStockLabel={t.productDetail.inStock}
              outOfStockLabel={t.productDetail.outOfStock}
            />
          </li>
        ))}
      </ul>
      {products.length === 0 ? (
        <div className="mt-12">
          <EmptyState
            title={t.catalog.noProductsTitle}
            description={`${t.catalog.noResults} ${t.catalog.noProductsHint}`}
            actionHref="/products"
            actionLabel={t.catalog.clear}
          />
        </div>
      ) : null}
    </main>
  );
}
