import Link from "next/link";
import { getAdminSession } from "@/lib/admin/session";
import { listPaymentsForAdmin } from "@/lib/admin/payments";
import { adminPaymentUpdateForm } from "@/admin/payment-actions";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime } from "@/lib/format-date";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";
import { paymentStatusLabel } from "@/lib/order-status-label";

export const dynamic = "force-dynamic";

export default async function AdminPaymentsPage() {
  const session = await getAdminSession();
  if (!session) return null;
  const t = getDictionary(getLocaleFromCookieServer());
  const payments = await listPaymentsForAdmin();

  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight text-foreground">{t.admin.linkPayments}</h1>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
        {t.admin.paymentsIntro}
      </p>

      {payments.length === 0 ? (
        <div className="mt-10">
          <EmptyState title={t.admin.noPaymentsYet} />
        </div>
      ) : (
        <div className="mt-8 space-y-4">
          {payments.map((p) => (
            <article
              key={p.id}
              className="rounded-2xl border border-border bg-card p-4 shadow-card"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {t.admin.paymentRecordLabel} #{p.id.slice(-8)}
                  </p>
                  <p className="text-xs text-muted">
                    {t.admin.thOrder}{" "}
                    <Link
                      href={`/admin/orders/${p.orderId}`}
                      className="underline underline-offset-2"
                    >
                      #{p.orderId.slice(-8)}
                    </Link>{" "}
                    · {formatDateTime(p.createdAt)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold tabular-nums text-foreground">
                    {p.currency.toUpperCase()} {p.amount.toFixed(2)}
                  </p>
                  <p className="text-xs text-muted">
                    {p.method.toUpperCase()} · {paymentStatusLabel(p.status, t)}
                  </p>
                </div>
              </div>

              <form action={adminPaymentUpdateForm} className="mt-4 grid gap-3 md:grid-cols-4">
                <input type="hidden" name="paymentId" value={p.id} />
                <label className="flex flex-col gap-1 text-xs">
                  <span>{t.admin.thStatus}</span>
                  <select
                    name="status"
                    defaultValue={p.status}
                    className="rounded-md border border-black/15 bg-transparent px-2 py-1.5 text-sm dark:border-white/20"
                  >
                    <option value="pending">{t.paymentStatus.pending}</option>
                    <option value="paid">{t.paymentStatus.paid}</option>
                    <option value="failed">{t.paymentStatus.failed}</option>
                  </select>
                </label>
                <label className="flex flex-col gap-1 text-xs">
                  <span>{t.admin.transactionIdLabel}</span>
                  <input
                    name="transactionId"
                    defaultValue={p.transactionId}
                    className="rounded-md border border-black/15 bg-transparent px-2 py-1.5 text-sm dark:border-white/20"
                  />
                </label>
                <label className="flex flex-col gap-1 text-xs md:col-span-2">
                  <span>{t.admin.failureReasonLabel}</span>
                  <input
                    name="failureReason"
                    defaultValue={p.failureReason}
                    className="rounded-md border border-black/15 bg-transparent px-2 py-1.5 text-sm dark:border-white/20"
                  />
                </label>
                <div className="md:col-span-4 flex items-center justify-between gap-3">
                  <p className="text-xs text-muted">
                    {t.admin.providerLabel}: {p.provider || "—"} {p.providerSessionId ? `· ${t.admin.sessionLabel}: ${p.providerSessionId}` : ""}
                  </p>
                  <button
                    type="submit"
                    className="rounded-full bg-foreground px-4 py-2 text-xs font-medium text-background"
                  >
                    {t.admin.savePayment}
                  </button>
                </div>
              </form>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

