"use client";

import { useEffect, useMemo, useState } from "react";
import { DollarSign, Grid3X3, Package, ReceiptText, Users } from "lucide-react";

type StatItem = {
  key: "users" | "products" | "categories" | "orders" | "revenuePending";
  label: string;
  value: number;
  format: "int" | "currency";
  icon: React.ReactNode;
  badgeVar:
    | "--badge-indigo"
    | "--badge-cyan"
    | "--badge-violet"
    | "--badge-teal"
    | "--badge-success";
};

function formatValue(n: number, format: StatItem["format"]): string {
  if (format === "currency") return `$${n.toFixed(2)}`;
  return String(Math.round(n));
}

function useCountUp(target: number, durationMs = 1000) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let raf = 0;
    const start = performance.now();
    const from = 0;
    const to = Number.isFinite(target) ? target : 0;

    function tick(now: number) {
      const t = Math.min(1, (now - start) / durationMs);
      // easeOutCubic
      const eased = 1 - Math.pow(1 - t, 3);
      setValue(from + (to - from) * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    }

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, durationMs]);

  return value;
}

function StatCard({ item }: { item: StatItem }) {
  const animated = useCountUp(item.value, 800);
  const display = useMemo(
    () => formatValue(animated, item.format),
    [animated, item.format],
  );

  return (
    <div className="admin-stat-card reveal-in group relative min-w-0 shrink flex-1 overflow-visible rounded-3xl p-5">
      <div className="pointer-events-none absolute inset-0 rounded-3xl bg-[radial-gradient(circle_at_top_right,color-mix(in_srgb,var(--accent-primary)_15%,transparent),transparent_60%)] opacity-70" />

      <div className="relative flex items-start justify-between gap-3">
        <dt className="admin-stat-label">{item.label}</dt>
        <span
          className="admin-stat-icon"
          style={{
            background: `color-mix(in srgb, var(${item.badgeVar}) 22%, transparent)`,
            borderColor: `color-mix(in srgb, var(${item.badgeVar}) 35%, transparent)`,
            color: `var(${item.badgeVar})`,
          }}
          aria-hidden
        >
          {item.icon}
        </span>
      </div>

      <dd className="admin-stat-number relative mt-4 tabular-nums">{display}</dd>
    </div>
  );
}

export function AdminStatCards({
  labels,
  stats,
}: {
  labels: {
    users: string;
    products: string;
    categories: string;
    orders: string;
    pendingRevenue: string;
  };
  stats: {
    users: number;
    products: number;
    categories: number;
    orders: number;
    revenuePending: number;
  };
}) {
  const items: StatItem[] = useMemo(
    () => [
      {
        key: "users",
        label: labels.users,
        value: stats.users,
        format: "int",
        icon: <Users className="h-4 w-4" />,
        badgeVar: "--badge-indigo",
      },
      {
        key: "products",
        label: labels.products,
        value: stats.products,
        format: "int",
        icon: <Package className="h-4 w-4" />,
        badgeVar: "--badge-cyan",
      },
      {
        key: "categories",
        label: labels.categories,
        value: stats.categories,
        format: "int",
        icon: <Grid3X3 className="h-4 w-4" />,
        badgeVar: "--badge-violet",
      },
      {
        key: "orders",
        label: labels.orders,
        value: stats.orders,
        format: "int",
        icon: <ReceiptText className="h-4 w-4" />,
        badgeVar: "--badge-teal",
      },
      {
        key: "revenuePending",
        label: labels.pendingRevenue,
        value: stats.revenuePending,
        format: "currency",
        icon: <DollarSign className="h-4 w-4" />,
        badgeVar: "--badge-success",
      },
    ],
    [labels, stats],
  );

  return (
    <dl className="mt-8 overflow-visible sm:grid sm:grid-cols-2 sm:gap-4 lg:flex lg:gap-4">
      {items.map((item, i) => (
        <div key={item.key} style={{ animationDelay: `${i * 60}ms` }}>
          <StatCard item={item} />
        </div>
      ))}
    </dl>
  );
}

