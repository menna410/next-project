import Link from "next/link";
import { listMyOrders } from "@/orders/actions";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime } from "@/lib/format-date";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";
import { orderStatusLabel } from "@/lib/order-status-label";

export const dynamic = "force-dynamic";

export default async function OrdersPage() {
  const t = getDictionary(getLocaleFromCookieServer());
  const orders = await listMyOrders();

  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">
        {t.orders.title}
      </h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">{t.orders.intro}</p>
      {orders.length === 0 ? (
        <div className="mt-10">
          <EmptyState
            title={t.orders.empty}
            description={t.orders.emptyHint}
            actionHref="/products"
            actionLabel={t.orders.emptyCta}
          />
        </div>
      ) : (
        <ul className="mt-10 divide-y divide-border rounded-2xl border border-border bg-card shadow-card">
          {orders.map((o) => {
            const pieces = o.itemCount === 1 ? t.order.piece : t.order.pieces;
            return (
              <li key={o.id} className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 first:rounded-t-2xl last:rounded-b-2xl sm:px-5">
                <div className="min-w-0">
                  <p className="font-medium text-foreground">
                    {t.account.orderRefLabel} #{o.id.slice(-8)}
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    {formatDateTime(o.createdAt)} · {o.itemCount} {pieces} ·{" "}
                    {orderStatusLabel(o.status, t)}
                  </p>
                  <ul className="mt-2 space-y-1 text-sm text-muted">
                    {o.items.slice(0, 3).map((item) => (
                      <li key={`${o.id}-${item.productId}-${item.quantity}`}>
                        {item.name} - {item.quantity} x ${item.price.toFixed(2)}
                      </li>
                    ))}
                    {o.items.length > 3 ? (
                      <li className="text-xs">+{o.items.length - 3} more items</li>
                    ) : null}
                  </ul>
                </div>
                <div className="flex shrink-0 items-center gap-4">
                  <p className="font-semibold tabular-nums text-foreground">
                    ${o.total.toFixed(2)}
                  </p>
                  <Link
                    className="inline-flex min-h-10 items-center rounded-full border border-border px-4 text-sm font-medium text-foreground transition hover:bg-muted-bg"
                    href={`/account/orders/${o.id}`}
                  >
                    {t.account.details}
                  </Link>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </main>
  );
}

