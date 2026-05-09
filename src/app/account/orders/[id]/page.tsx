import Link from "next/link";
import { notFound } from "next/navigation";
import { getMyOrderById } from "@/orders/actions";
import { formatDateTime } from "@/lib/format-date";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";
import {
  orderStatusLabel,
  paymentStatusLabel,
} from "@/lib/order-status-label";

export const dynamic = "force-dynamic";

export default async function AccountOrderDetailPage({
  params,
}: {
  params: { id: string };
}) {
  const order = await getMyOrderById(params.id);
  const t = getDictionary(getLocaleFromCookieServer());
  if (!order) notFound();
  const timeline = ["pending", "confirmed", "shipped", "delivered"] as const;
  const normalizedStatus =
    order.status === "paid" || order.status === "processing"
      ? "confirmed"
      : order.status;
  const currentTimelineIndex = timeline.indexOf(
    normalizedStatus as (typeof timeline)[number],
  );

  return (
    <div>
      <Link
        href="/account/orders"
        className="text-sm text-black/60 underline-offset-4 hover:underline dark:text-white/60"
      >
        {t.order.backAllOrders}
      </Link>
      <h1 className="mt-4 text-2xl font-semibold">
        {t.order.orderTitle} #{order.id.slice(-8)}
      </h1>
      <p className="mt-1 text-sm text-muted">
        {formatDateTime(order.createdAt)} Â· {orderStatusLabel(order.status, t)}
      </p>
      <ol className="mt-4 flex flex-wrap gap-2 text-xs">
        {timeline.map((step, idx) => {
          const active = currentTimelineIndex >= idx;
          return (
            <li
              key={step}
              className={`rounded-full border px-3 py-1 ${
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-black/15 text-black/55 dark:border-white/20 dark:text-white/60"
              }`}
            >
              {orderStatusLabel(step, t)}
            </li>
          );
        })}
      </ol>

      {order.paymentMethod ? (
        <dl className="mt-4 grid gap-1 text-sm sm:max-w-md">
          <div className="flex justify-between gap-4">
            <dt className="text-black/55 dark:text-white/55">{t.order.payment}</dt>
            <dd>
              {order.paymentMethod === "stripe"
                ? t.order.paymentCard
                : t.order.paymentCod}
            </dd>
          </div>
          {order.paymentStatus ? (
            <div className="flex justify-between gap-4">
              <dt className="text-black/55 dark:text-white/55">
                {t.order.paymentStatus}
              </dt>
              <dd>{paymentStatusLabel(order.paymentStatus, t)}</dd>
            </div>
          ) : null}
          {order.promoCodeApplied ? (
            <div className="flex justify-between gap-4">
              <dt className="text-black/55 dark:text-white/55">{t.order.promo}</dt>
              <dd>{order.promoCodeApplied}</dd>
            </div>
          ) : null}
        </dl>
      ) : null}

      {order.shippingAddress ? (
        <div className="mt-6 rounded-lg border border-black/10 p-4 text-sm dark:border-white/10">
          <h2 className="font-medium">{t.order.shippingBlock}</h2>
          <p className="mt-2 text-black/75 dark:text-white/75">
            {order.shippingAddress.name}
            <br />
            {order.shippingAddress.addressLine1}
            {order.shippingAddress.addressLine2 ? (
              <>
                <br />
                {order.shippingAddress.addressLine2}
              </>
            ) : null}
            <br />
            {order.shippingAddress.city}
            {order.shippingAddress.state
              ? `, ${order.shippingAddress.state}`
              : ""}{" "}
            {order.shippingAddress.postalCode}
            <br />
            {order.shippingAddress.country}
            <br />
            <span className="text-black/55 dark:text-white/55">
              {order.shippingAddress.email}
            </span>
          </p>
        </div>
      ) : null}

      <ul className="mt-8 divide-y divide-black/10 dark:divide-white/10">
        {order.items.map((line) => (
          <li
            key={`${line.productId}-${line.name}`}
            className="flex flex-wrap justify-between gap-2 py-3"
          >
            <span>{line.name}</span>
            <span className="text-sm text-black/60 dark:text-white/60">
              ${line.price.toFixed(2)} Ã— {line.quantity}
            </span>
          </li>
        ))}
      </ul>

      {!order.legacyPricing &&
      typeof order.subtotal === "number" &&
      typeof order.shipping === "number" &&
      typeof order.tax === "number" &&
      typeof order.discount === "number" ? (
        <div className="mt-6 space-y-1 text-sm">
          <div className="flex justify-between">
            <span className="text-black/60 dark:text-white/60">{t.order.subtotal}</span>
            <span className="tabular-nums">${order.subtotal.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-black/60 dark:text-white/60">{t.order.discount}</span>
            <span className="tabular-nums">âˆ’${order.discount.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-black/60 dark:text-white/60">{t.order.tax}</span>
            <span className="tabular-nums">${order.tax.toFixed(2)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-black/60 dark:text-white/60">{t.order.shipping}</span>
            <span className="tabular-nums">${order.shipping.toFixed(2)}</span>
          </div>
        </div>
      ) : null}

      <p className="mt-6 text-lg font-semibold">
        {t.order.total}: ${order.total.toFixed(2)}
      </p>
      {order.legacyPricing ? (
        <p className="mt-2 text-xs text-black/50 dark:text-white/50">
          {t.order.legacyNote}
        </p>
      ) : null}
    </div>
  );
}






