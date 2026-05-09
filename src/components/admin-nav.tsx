"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/lib/i18n";
import {
  LayoutDashboard,
  Users,
  Store,
  ReceiptText,
  CreditCard,
  BadgePercent,
  Grid3X3,
  Package,
} from "lucide-react";

type AdminNavProps = {
  t: Dictionary["admin"];
};

export function AdminNav({ t }: AdminNavProps) {
  const pathname = usePathname() ?? "/admin";
  const groups: {
    id: string;
    links: { href: string; label: string; icon: React.ReactNode }[];
  }[] = [
    {
      id: "overview",
      links: [{ href: "/admin", label: t.dashboardTitle, icon: <LayoutDashboard className="h-4 w-4" /> }],
    },
    {
      id: "manage",
      links: [
        { href: "/admin/users", label: t.linkUsers, icon: <Users className="h-4 w-4" /> },
        { href: "/admin/sellers", label: t.linkSellers, icon: <Store className="h-4 w-4" /> },
        { href: "/admin/orders", label: t.linkOrders, icon: <ReceiptText className="h-4 w-4" /> },
        { href: "/admin/payments", label: t.linkPayments, icon: <CreditCard className="h-4 w-4" /> },
        { href: "/admin/discounts", label: t.linkDiscounts, icon: <BadgePercent className="h-4 w-4" /> },
        { href: "/admin/categories", label: t.linkCategories, icon: <Grid3X3 className="h-4 w-4" /> },
        { href: "/admin/products", label: t.linkProducts, icon: <Package className="h-4 w-4" /> },
      ],
    },
  ];

  return (
    <nav className="flex gap-1 overflow-x-auto pb-1 text-sm sm:flex-col sm:overflow-visible sm:pb-0">
      {groups.map((g, idx) => (
        <div key={g.id} className="flex shrink-0 flex-col">
          {idx > 0 ? (
            <div className="my-2 hidden border-t border-white/10 sm:block" />
          ) : null}
          {g.links.map((l) => {
            const active =
              l.href === "/admin"
                ? pathname === "/admin"
                : pathname === l.href || pathname.startsWith(`${l.href}/`);

            return (
              <Link
                key={l.href}
                href={l.href}
                className={`reveal-in group relative flex items-center gap-2 rounded-full py-2.5 pe-3 text-sm transition-all ${
                  active
                    ? "admin-nav-active-glow bg-[var(--accent-gradient)] font-semibold text-white"
                    : "text-white/70 hover:bg-[var(--bg-surface-hover)] hover:text-white"
                }`}
                style={{
                  paddingLeft: active ? 16 : 12,
                  animationDelay: `${(idx * 10 + g.links.findIndex((x) => x.href === l.href)) * 50}ms`,
                }}
              >
                {/* Left edge bars */}
                <span
                  className={`absolute left-0 top-0 h-full w-[3px] rounded-l-full transition-all ${
                    active
                      ? "bg-white opacity-100"
                      : "bg-[var(--accent-primary)] opacity-0 group-hover:opacity-100"
                  }`}
                />

                {/* Slide-in / text shift */}
                <span
                  className={`relative flex items-center gap-2 transition-all duration-200 ease-in-out ${
                    active ? "" : "group-hover:translate-x-1"
                  }`}
                >
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition ${
                      active ? "text-white opacity-100" : "text-white/70 group-hover:text-white"
                    }`}
                    aria-hidden
                  >
                    {l.icon}
                  </span>
                  <span className={active ? "text-white font-semibold" : ""}>
                    {l.label}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
