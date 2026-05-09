import Link from "next/link";
import { getDictionary } from "@/lib/i18n";

export function AccountNav({
  currentPath,
}: {
  currentPath: string;
}) {
  const t = getDictionary();
  const links = [
    { href: "/account", label: t.accountNav.profile },
    { href: "/account/rewards", label: t.accountNav.rewards },
    { href: "/account/seller", label: t.nav.seller },
    { href: "/account/wishlist", label: t.accountNav.wishlist },
    { href: "/account/orders", label: t.accountNav.orders },
    { href: "/account/reviews", label: t.accountNav.reviews },
  ] as const;
  return (
    <nav className="flex flex-row gap-1 text-sm whitespace-nowrap lg:flex-col lg:whitespace-normal">
      {links.map(({ href, label }) => {
        const active =
          href === "/account"
            ? currentPath === "/account"
            : currentPath.startsWith(href);
        return (
          <Link
            key={href}
            href={href}
            className={`rounded-lg px-3 py-2.5 transition ${
              active
                ? "border border-border bg-muted-bg font-semibold text-foreground"
                : "text-muted hover:bg-muted-bg/60 hover:text-foreground"
            }`}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
