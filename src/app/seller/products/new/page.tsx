import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { listCategories } from "@/categories/queries";
import { authOptions } from "@/auth/options";
import { isStaff } from "@/lib/auth/roles";
import { ProductForm } from "@/components/product-form";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function SellerNewProductPage() {
  const t = getDictionary(getLocaleFromCookieServer());
  const session = await getServerSession(authOptions);
  if (!session?.user || !isStaff(session.user.role)) redirect("/");
  const categories = await listCategories();
  if (!categories.length) {
    return (
      <main className="mx-auto max-w-xl px-4 py-10">
        <p className="text-sm text-black/70 dark:text-white/70">
          {t.admin.sellerNeedCategories}
        </p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <Link
        href="/seller/products"
        className="text-sm text-black/60 underline dark:text-white/60"
      >
        {t.admin.backToProductList}
      </Link>
      <h1 className="mt-4 text-2xl font-semibold">{t.admin.newProductPageTitle}</h1>
      <div className="mt-8">
        <ProductForm categories={categories} t={t.productForm} />
      </div>
    </main>
  );
}





