import Link from "next/link";
import { getAdminStats } from "@/admin/actions";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";
import { AdminStatCards } from "@/components/admin/admin-stat-cards";
import {
  Package as OrdersIcon,
  ArrowRight,
  Plus,
  Users as UsersIcon,
  Store as StoreIcon,
  Package as PackageIcon,
  CreditCard as CreditCardIcon,
  Tag as TagIcon,
  Grid3X3 as GridIcon,
  Box as BoxIcon,
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const locale = getLocaleFromCookieServer();
  const dict = getDictionary(locale);
  const date = new Date();
  const dateLabel = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  })
    .format(date)
    .replace(/,\s(\d{4})$/, " $1");
  const dashboardLinks: { href: string; label: string; hint: string }[] = [
    { href: "/admin/users", label: dict.admin.linkUsers, hint: dict.admin.hintUsers },
    { href: "/admin/sellers", label: dict.admin.linkSellers, hint: dict.admin.hintSellers },
    { href: "/admin/orders", label: dict.admin.linkOrders, hint: dict.admin.hintOrders },
    { href: "/admin/payments", label: dict.admin.linkPayments, hint: dict.admin.hintPayments },
    {
      href: "/admin/discounts",
      label: dict.admin.linkDiscounts,
      hint: dict.admin.hintDiscounts,
    },
    {
      href: "/admin/categories",
      label: dict.admin.linkCategories,
      hint: dict.admin.hintCategories,
    },
    {
      href: "/admin/products",
      label: dict.admin.linkProducts,
      hint: dict.admin.hintProducts,
    },
  ];
  const stats = await getAdminStats();

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="admin-title text-[2.2rem] font-bold leading-tight tracking-tight text-white">
              {dict.admin.dashboardTitle}
            </h1>
            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
              <span className="live-dot" aria-hidden />
              Live
            </span>
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-secondary)]">
            {dict.admin.dashboardIntro} — {dateLabel}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link
            href="/admin/orders"
            className="admin-btn admin-btn-outline inline-flex items-center gap-2 px-4"
          >
            <OrdersIcon className="h-4 w-4" aria-hidden />
            {dict.admin.linkOrders}
          </Link>
          <Link
            href="/admin/products"
            className="admin-btn admin-btn-primary inline-flex items-center gap-2 px-4"
          >
            <Plus className="h-4 w-4" aria-hidden />
            {dict.admin.linkProducts}
          </Link>
        </div>
      </div>

      {stats ? (
        <AdminStatCards
          labels={{
            users: dict.admin.statUsers,
            products: dict.admin.statProducts,
            categories: dict.admin.statCategories,
            orders: dict.admin.statOrders,
            pendingRevenue: dict.admin.pendingRevenue,
          }}
          stats={stats}
        />
      ) : null}

      <nav className="mt-10 grid gap-4 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        {dashboardLinks.map((l, idx) => {
          const icon =
            l.href === "/admin/users" ? (
              <UsersIcon className="h-[18px] w-[18px] text-[var(--accent-primary)]" />
            ) : l.href === "/admin/sellers" ? (
              <StoreIcon className="h-[18px] w-[18px] text-[var(--accent-primary)]" />
            ) : l.href === "/admin/orders" ? (
              <PackageIcon className="h-[18px] w-[18px] text-[var(--accent-primary)]" />
            ) : l.href === "/admin/payments" ? (
              <CreditCardIcon className="h-[18px] w-[18px] text-[var(--accent-primary)]" />
            ) : l.href === "/admin/discounts" ? (
              <TagIcon className="h-[18px] w-[18px] text-[var(--accent-primary)]" />
            ) : l.href === "/admin/categories" ? (
              <GridIcon className="h-[18px] w-[18px] text-[var(--accent-primary)]" />
            ) : (
              <BoxIcon className="h-[18px] w-[18px] text-[var(--accent-primary)]" />
            );

          return (
          <Link
            key={l.href}
            href={l.href}
              className="admin-section-card reveal-in group relative overflow-hidden p-5"
              style={{
                animationDelay: `${idx * 40}ms`,
              }}
          >
            <span className="pointer-events-none admin-section-left-accent" />
            <div className="relative">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="me-1">{icon}</span>
                  <p className="admin-title admin-section-title text-base font-bold tracking-tight text-white">
                    {l.label}
                  </p>
                </div>
                <ArrowRight className="admin-section-arrow h-4 w-4 text-white" />
              </div>
              <p className="mt-2 admin-section-subtitle">
                {l.hint}
              </p>
            </div>
          </Link>
          );
        })}
      </nav>
    </div>
  );
}
