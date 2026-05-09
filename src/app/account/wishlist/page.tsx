import Link from "next/link";
import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { listWishlistForUser } from "@/account/queries";
import { removeWishlistRowFromForm } from "@/account/wishlist-actions";
import { authOptions } from "@/auth/options";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function AccountWishlistPage() {
  const t = getDictionary(getLocaleFromCookieServer());
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login?callbackUrl=/account/wishlist");
  const items = await listWishlistForUser(session.user.id);

  return (
    <div>
      <h1 className="text-2xl font-semibold">{t.account.wishlistTitle}</h1>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">
        {t.account.wishlistIntro}
      </p>
      <ul className="mt-8 divide-y divide-black/10 dark:divide-white/10">
        {items.length === 0 ? (
          <li className="py-6 text-sm text-black/60 dark:text-white/60">
            {t.account.wishlistEmpty}{" "}
            <Link className="underline" href="/products">
              {t.cart.browseProducts}
            </Link>
          </li>
        ) : (
          items.map((row) => (
            <li
              key={row.productId}
              className="flex flex-wrap items-center justify-between gap-4 py-4"
            >
              <div>
                <Link
                  href={`/products/${row.slug}`}
                  className="font-medium hover:underline"
                >
                  {row.name}
                </Link>
                <p className="text-sm text-black/60 dark:text-white/60">
                  ${row.price.toFixed(2)}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  className="text-sm underline-offset-4 hover:underline"
                  href={`/products/${row.slug}`}
                >
                  {t.account.wishlistView}
                </Link>
                <form action={removeWishlistRowFromForm}>
                  <input type="hidden" name="productId" value={row.productId} />
                  <button
                    type="submit"
                    className="text-sm text-red-600 underline-offset-4 hover:underline dark:text-red-400"
                  >
                    {t.account.wishlistRemove}
                  </button>
                </form>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}





