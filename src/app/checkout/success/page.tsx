import Link from "next/link";
import { getOrderConfirmation } from "@/checkout/actions";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function CheckoutSuccessPage({
  searchParams,
}: {
  searchParams: { orderId?: string; t?: string };
}) {
  const t = getDictionary(getLocaleFromCookieServer());
  const snap = await getOrderConfirmation(
    searchParams.orderId,
    searchParams.t,
  );

  if (!snap) {
    return (
      <main className="mx-auto max-w-lg px-4 py-16 text-center">
        <h1 className="text-xl font-semibold">{t.checkoutSuccess.thanks}</h1>
        <p className="mt-3 text-sm text-black/65 dark:text-white/65">
          {t.checkoutSuccess.generic}
        </p>
        <Link className="mt-8 inline-block underline" href="/products">
          {t.checkoutSuccess.continue}
        </Link>
      </main>
    );
  }

  const itemLabel =
    snap.itemCount === 1 ? t.order.piece : t.order.pieces;

  return (
    <main className="mx-auto max-w-lg px-4 py-16">
      <h1 className="text-2xl font-semibold">{t.checkoutSuccess.confirmedTitle}</h1>
      <p className="mt-2 text-sm text-black/60 dark:text-white/60">
        {t.checkoutSuccess.orderRef} #{snap.id.slice(-8)} Â· {snap.itemCount}{" "}
        {itemLabel}
      </p>
      <dl className="mt-8 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-black/60 dark:text-white/60">{t.checkoutSuccess.total}</dt>
          <dd className="font-semibold tabular-nums">${snap.total.toFixed(2)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-black/60 dark:text-white/60">
            {t.checkoutSuccess.paymentMethod}
          </dt>
          <dd>
            {snap.paymentMethod === "stripe"
              ? t.checkoutSuccess.paymentCard
              : t.checkoutSuccess.paymentCod}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-black/60 dark:text-white/60">
            {t.checkoutSuccess.paymentStatus}
          </dt>
          <dd>
            {t.paymentStatus[snap.paymentStatus as keyof typeof t.paymentStatus] ??
              snap.paymentStatus}
          </dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-black/60 dark:text-white/60">
            {t.checkoutSuccess.orderStatus}
          </dt>
          <dd>{t.orderStatus[snap.status as keyof typeof t.orderStatus] ?? snap.status}</dd>
        </div>
      </dl>
      <p className="mt-8 text-xs text-black/50 dark:text-white/50">
        {t.checkoutSuccess.receiptNote}
      </p>
      <div className="mt-10 flex flex-wrap gap-4">
        <Link className="underline" href="/products">
          {t.checkoutSuccess.continue}
        </Link>
        <Link className="underline" href="/cart">
          {t.checkoutSuccess.cart}
        </Link>
      </div>
    </main>
  );
}





