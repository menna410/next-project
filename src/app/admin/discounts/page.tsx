import { getAdminSession } from "@/lib/admin/session";
import { listPromosForAdmin } from "@/lib/admin/promocodes";
import {
  adminPromoCreateForm,
  adminPromoDeleteForm,
  adminPromoUpdateForm,
} from "@/admin/promo-actions";
import { formatDate } from "@/lib/format-date";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function AdminDiscountsPage() {
  const t = getDictionary(getLocaleFromCookieServer());
  const session = await getAdminSession();
  if (!session) return null;
  const promos = await listPromosForAdmin();

  return (
    <div>
      <h1 className="text-2xl font-semibold">{t.admin.pageDiscountsTitle}</h1>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">
        {t.admin.discountsIntro}
      </p>

      <div className="mt-8 overflow-x-auto rounded-lg border border-black/10 dark:border-white/10">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-black/10 bg-black/[0.03] dark:border-white/10 dark:bg-white/[0.04]">
            <tr>
              <th className="px-3 py-2 font-medium">{t.admin.thCode}</th>
              <th className="px-3 py-2 font-medium">{t.admin.thKind}</th>
              <th className="px-3 py-2 font-medium">{t.admin.thValue}</th>
              <th className="px-3 py-2 font-medium">{t.admin.thMinSubtotal}</th>
              <th className="px-3 py-2 font-medium">{t.admin.thActive}</th>
              <th className="px-3 py-2 font-medium">{t.admin.thExpires}</th>
              <th className="px-3 py-2 font-medium" />
            </tr>
          </thead>
          <tbody>
            {promos.map((p) => (
              <tr
                key={p.id}
                className="border-b border-black/5 last:border-0 dark:border-white/10"
              >
                <td className="px-3 py-2 font-mono font-medium align-top">{p.code}</td>
                <td className="px-3 py-2 align-top" colSpan={6}>
                  <div className="flex flex-wrap items-center gap-3">
                    <form action={adminPromoUpdateForm} className="flex flex-wrap items-center gap-2">
                      <input type="hidden" name="id" value={p.id} />
                      <select
                        name="kind"
                        defaultValue={p.kind}
                        className="rounded-md border border-black/15 bg-transparent px-2 py-1 dark:border-white/20"
                      >
                        <option value="percent">{t.admin.promoPercentOption}</option>
                        <option value="fixed">{t.admin.promoFixedOption}</option>
                      </select>
                      <input
                        name="value"
                        type="number"
                        step="0.01"
                        min={0}
                        defaultValue={p.value}
                        className="w-24 rounded-md border border-black/15 bg-transparent px-2 py-1 dark:border-white/20"
                      />
                      <input
                        name="minSubtotal"
                        type="number"
                        step="0.01"
                        min={0}
                        defaultValue={p.minSubtotal}
                        className="w-24 rounded-md border border-black/15 bg-transparent px-2 py-1 dark:border-white/20"
                      />
                      <label className="inline-flex items-center gap-1 text-xs">
                        <input type="checkbox" name="active" defaultChecked={p.active} />
                        <span>{t.admin.thActive}</span>
                      </label>
                      <input
                        name="expiresAt"
                        type="datetime-local"
                        defaultValue={
                          p.expiresAt
                            ? new Date(p.expiresAt).toISOString().slice(0, 16)
                            : ""
                        }
                        className="rounded-md border border-black/15 bg-transparent px-2 py-1 dark:border-white/20"
                      />
                      <button
                        type="submit"
                        className="rounded-md border border-black/15 px-2 py-1 text-xs dark:border-white/20"
                      >
                        Save
                      </button>
                    </form>
                    <form action={adminPromoDeleteForm}>
                      <input type="hidden" name="id" value={p.id} />
                      <button
                        type="submit"
                        className="text-xs text-red-600 hover:underline dark:text-red-400"
                      >
                        {t.admin.delete}
                      </button>
                    </form>
                    <span className="text-xs text-black/65 dark:text-white/65">
                      {p.expiresAt ? formatDate(p.expiresAt) : "â€”"}
                    </span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <section className="mt-10 max-w-md rounded-lg border border-black/10 p-4 dark:border-white/10">
        <h2 className="text-sm font-semibold">{t.admin.promoCreateTitle}</h2>
        <form action={adminPromoCreateForm} className="mt-4 space-y-3 text-sm">
          <label className="flex flex-col gap-1">
            <span>{t.admin.promoCodeLabel}</span>
            <input
              name="code"
              required
              className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span>{t.admin.promoKindLabel}</span>
            <select
              name="kind"
              className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
            >
              <option value="percent">{t.admin.promoPercentOption}</option>
              <option value="fixed">{t.admin.promoFixedOption}</option>
            </select>
          </label>
          <label className="flex flex-col gap-1">
            <span>{t.admin.promoValueLabel}</span>
            <input
              name="value"
              type="number"
              step="0.01"
              min={0}
              required
              className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
            />
          </label>
          <label className="flex flex-col gap-1">
            <span>{t.admin.promoMinSubLabel}</span>
            <input
              name="minSubtotal"
              type="number"
              step="0.01"
              min={0}
              defaultValue={0}
              className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
            />
          </label>
          <label className="flex items-center gap-2">
            <input type="checkbox" name="active" defaultChecked />
            <span>{t.admin.promoActiveLabel}</span>
          </label>
          <label className="flex flex-col gap-1">
            <span>{t.admin.promoExpiresLabel}</span>
            <input
              name="expiresAt"
              type="datetime-local"
              className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
            />
          </label>
          <button
            type="submit"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
          >
            {t.admin.promoCreateButton}
          </button>
        </form>
      </section>
    </div>
  );
}





