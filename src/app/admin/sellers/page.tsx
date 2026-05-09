import { getAdminSession } from "@/lib/admin/session";
import {
  listSellerStatsForAdmin,
  type SellerStatsRange,
} from "@/lib/admin/sellers";
import { EmptyState } from "@/components/ui/empty-state";
import { formatDateTime } from "@/lib/format-date";
import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function AdminSellersPage({
  searchParams,
}: {
  searchParams: { range?: string; q?: string };
}) {
  const t = getDictionary(getLocaleFromCookieServer());
  const session = await getAdminSession();
  if (!session) return null;

  const rangeRaw = searchParams.range ?? "all";
  const range: SellerStatsRange =
    rangeRaw === "7d" || rangeRaw === "30d" || rangeRaw === "90d"
      ? rangeRaw
      : "all";
  const q = (searchParams.q ?? "").trim();

  const sellers = await listSellerStatsForAdmin({
    limit: 250,
    range,
    search: q,
  });
  const csvHref = `/api/admin/sellers/export?range=${encodeURIComponent(range)}&q=${encodeURIComponent(q)}`;

  return (
    <div>
      <h1 className="text-2xl font-semibold">{t.admin.linkSellers}</h1>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">
        {t.admin.sellersIntro}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <Link
          href="/admin/sellers"
          className={`rounded-md border px-2.5 py-1 text-xs ${
            range === "all"
              ? "border-foreground bg-foreground text-background"
              : "border-border"
          }`}
        >
          {t.admin.sellersRangeAll}
        </Link>
        <Link
          href={`/admin/sellers?range=7d&q=${encodeURIComponent(q)}`}
          className={`rounded-md border px-2.5 py-1 text-xs ${
            range === "7d"
              ? "border-foreground bg-foreground text-background"
              : "border-border"
          }`}
        >
          {t.admin.sellersRange7d}
        </Link>
        <Link
          href={`/admin/sellers?range=30d&q=${encodeURIComponent(q)}`}
          className={`rounded-md border px-2.5 py-1 text-xs ${
            range === "30d"
              ? "border-foreground bg-foreground text-background"
              : "border-border"
          }`}
        >
          {t.admin.sellersRange30d}
        </Link>
        <Link
          href={`/admin/sellers?range=90d&q=${encodeURIComponent(q)}`}
          className={`rounded-md border px-2.5 py-1 text-xs ${
            range === "90d"
              ? "border-foreground bg-foreground text-background"
              : "border-border"
          }`}
        >
          {t.admin.sellersRange90d}
        </Link>
      </div>
      <form className="mt-4 flex flex-wrap items-center gap-2" method="get">
        <input type="hidden" name="range" value={range} />
        <input
          name="q"
          defaultValue={q}
          placeholder={t.admin.sellersSearchPlaceholder}
          className="min-w-[260px] rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm dark:border-white/20"
        />
        <button
          type="submit"
          className="rounded-md border border-black/15 px-3 py-2 text-sm dark:border-white/20"
        >
          Search
        </button>
        <a
          href={csvHref}
          className="rounded-md border border-black/15 px-3 py-2 text-sm dark:border-white/20"
        >
          {t.admin.sellersExportCsv}
        </a>
      </form>

      {sellers.length === 0 ? (
        <div className="mt-8">
          <EmptyState title={t.admin.noSellersYet} />
        </div>
      ) : (
        <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-card shadow-card">
          <table className="w-full min-w-[1200px] text-left text-sm">
            <thead className="border-b border-border bg-muted-bg/50 dark:bg-muted-bg/10">
              <tr>
                <th className="px-3 py-3 font-medium">{t.admin.sellersThSeller}</th>
                <th className="px-3 py-3 font-medium">{t.admin.sellersThStore}</th>
                <th className="px-3 py-3 font-medium">{t.admin.sellersThProfile}</th>
                <th className="px-3 py-3 font-medium">{t.admin.sellersThProducts}</th>
                <th className="px-3 py-3 font-medium">{t.admin.sellersThStock}</th>
                <th className="px-3 py-3 font-medium">{t.admin.sellersThOrders}</th>
                <th className="px-3 py-3 font-medium">{t.admin.sellersThUnitsSold}</th>
                <th className="px-3 py-3 font-medium">{t.admin.sellersThGrossRevenue}</th>
                <th className="px-3 py-3 font-medium">{t.admin.sellersThPaidRevenue}</th>
                <th className="px-3 py-3 font-medium">{t.admin.sellersThFlags}</th>
              </tr>
            </thead>
            <tbody>
              {sellers.map((s) => (
                <tr key={s.id} className="border-b border-border last:border-0">
                  <td className="px-3 py-3 align-top">
                    <p className="font-medium">{s.email}</p>
                    <p className="text-xs text-muted">{s.name || "—"}</p>
                    <p className="text-xs text-muted">{formatDateTime(s.createdAt)}</p>
                  </td>
                  <td className="px-3 py-3 align-top">
                    <p>{s.sellerStoreName || "—"}</p>
                    <p className="text-xs text-muted">{s.sellerPayoutEmail || t.admin.sellerNoPayoutEmail}</p>
                  </td>
                  <td className="px-3 py-3 align-top">
                    {s.sellerProfileCompleted ? (
                      <span className="rounded-full bg-success/15 px-2 py-0.5 text-xs font-medium text-success">
                        {t.admin.sellerProfileComplete}
                      </span>
                    ) : (
                      <span className="rounded-full bg-warning/15 px-2 py-0.5 text-xs font-medium text-warning">
                        {t.admin.sellerProfileIncomplete}
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3 align-top">
                    <span className="tabular-nums">{s.productCount}</span>
                    <span className="text-xs text-muted"> ({s.activeProductCount} {t.admin.sellersActiveProductsSuffix})</span>
                  </td>
                  <td className="px-3 py-3 align-top tabular-nums">{s.totalStock}</td>
                  <td className="px-3 py-3 align-top">
                    <span className="tabular-nums">{s.orderCount}</span>
                    <span className="text-xs text-muted"> ({s.paidOrderCount} {t.admin.sellersPaidOrdersSuffix})</span>
                  </td>
                  <td className="px-3 py-3 align-top tabular-nums">{s.unitsSold}</td>
                  <td className="px-3 py-3 align-top tabular-nums">
                    ${s.grossRevenue.toFixed(2)}
                  </td>
                  <td className="px-3 py-3 align-top tabular-nums">
                    ${s.paidRevenue.toFixed(2)}
                  </td>
                  <td className="px-3 py-3 align-top">
                    {s.banned ? <p className="text-xs text-amber-700 dark:text-amber-400">{t.admin.sellersFlagBanned}</p> : null}
                    {s.deleted ? <p className="text-xs text-red-700 dark:text-red-400">{t.admin.sellersFlagDeleted}</p> : null}
                    {!s.banned && !s.deleted ? <p className="text-xs text-muted">{t.admin.statusActive}</p> : null}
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
