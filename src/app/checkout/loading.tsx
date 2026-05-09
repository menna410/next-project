import { CheckoutSkeleton } from "@/components/ui/skeleton";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export default function CheckoutLoading() {
  const t = getDictionary(getLocaleFromCookieServer());
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <p className="mb-6 text-xs font-semibold uppercase tracking-wider text-muted">
        {t.checkout.loading}
      </p>
      <CheckoutSkeleton />
    </main>
  );
}
