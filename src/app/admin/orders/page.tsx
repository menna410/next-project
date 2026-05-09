import Link from "next/link";
import { getAdminSession } from "@/lib/admin/session";
import { listOrdersForAdmin } from "@/lib/admin/orders";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime } from "@/lib/format-date";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";
import {
  adminPaymentMethodLabel,
  orderStatusLabel,
  paymentStatusLabel,
} from "@/lib/order-status-label";

export const dynamic = "force-dynamic";

export default async function AdminOrdersPage() {
  const t = getDictionary(getLocaleFromCookieServer());
  const session = await getAdminSession();
  if (!session) return null;
  const orders = await listOrdersForAdmin(100);

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">
        {t.admin.pageOrdersTitle}
      </h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        {t.admin.ordersIntro}
      </p>
      {orders.length === 0 ? (
        <div className="mt-10">
          <EmptyState title={t.admin.ordersEmpty} />
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card shadow-card">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead className="border-b border-border bg-muted-bg/50 dark:bg-muted-bg/10">
              <tr>
                <th className="px-3 py-3 font-medium text-foreground">
                  {t.admin.thOrder}
                </th>
                <th className="px-3 py-3 font-medium text-foreground">
                  {t.admin.thCustomer}
                </th>
                <th className="px-3 py-3 font-medium text-foreground">
                  {t.admin.thItems}
                </th>
                <th className="px-3 py-3 font-medium text-foreground">
                  {t.admin.thTotal}
                </th>
                <th className="px-3 py-3 font-medium text-foreground">
                  {t.admin.thStatus}
                </th>
                <th className="px-3 py-3 font-medium text-foreground">
                  {t.admin.thPayment}
                </th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="border-b border-border last:border-0">
                  <td className="px-3 py-3">
                    <Link
                      href={`/admin/orders/${o.id}`}
                      className="font-medium text-foreground underline-offset-2 hover:underline"
                    >
                      #{o.id.slice(-8)}
                    </Link>
                    <p className="text-xs text-muted">{formatDateTime(o.createdAt)}</p>
                  </td>
                  <td className="px-3 py-3">{o.customerEmail}</td>
                  <td className="px-3 py-3">{o.itemCount}</td>
                  <td className="px-3 py-3 tabular-nums font-medium">
                    ${o.total.toFixed(2)}
                  </td>
                  <td className="px-3 py-3">{orderStatusLabel(o.status, t)}</td>
                  <td className="px-3 py-3 text-muted">
                    {adminPaymentMethodLabel(o.paymentMethod, t)}
                    {o.paymentStatus ? (
                      <span className="block text-xs">
                        {paymentStatusLabel(o.paymentStatus, t)}
                      </span>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}






