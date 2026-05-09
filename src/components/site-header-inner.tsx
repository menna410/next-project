"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CartNavLink } from "@/components/cart-nav-link";
import { SignOutButton } from "@/components/sign-out-button";
import type { Dictionary } from "@/lib/i18n";
import { ShoppingBag } from "lucide-react";

type SiteHeaderInnerProps = {
  t: Dictionary;
  isSignedIn: boolean;
  email: string | null;
  showSeller: boolean;
  showAdmin: boolean;
};

export function SiteHeaderInner({
  t,
  isSignedIn,
  email,
  showSeller,
  showAdmin,
}: SiteHeaderInnerProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const adminTheme = (pathname ?? "").startsWith("/admin");

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  function navLinkClass(href: string) {
    const active = href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
    return `${adminTheme ? "topnav-link" : "nav-underline"} rounded-xl px-3 py-2 ${
      adminTheme && active ? "topnav-link-active" : ""
    }`;
  }

  return (
    <header
      className={`sticky top-0 z-50 fade-in ${
        adminTheme ? "topnav-admin" : "border-b border-border bg-background/65 backdrop-blur-xl"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-6 py-4 sm:px-8 lg:px-12">
        <Link
          href="/"
          className={`inline-flex shrink-0 items-center gap-2 text-base font-bold tracking-tight ${
            adminTheme ? "text-white" : "text-primary"
          }`}
        >
          <span
            className={`inline-flex h-8 w-8 items-center justify-center rounded-xl ${
              adminTheme ? "topnav-pill" : "border border-border bg-card/70"
            }`}
            aria-hidden
          >
            <ShoppingBag className={adminTheme ? "h-4 w-4 text-white" : "h-4 w-4 text-primary"} />
          </span>
          {t.nav.brand}
        </Link>

        <nav
          className="hidden flex-wrap items-center gap-1 md:flex"
          aria-label="Primary"
        >
          <Link className={navLinkClass("/products")} href="/products">
            {t.nav.products}
          </Link>
          <CartNavLink className={navLinkClass("/cart")} />
          {isSignedIn ? (
            <>
              <Link className={navLinkClass("/orders")} href="/orders">
                {t.nav.orders}
              </Link>
              <Link className={navLinkClass("/account")} href="/account">
                {t.nav.account}
              </Link>
              {showSeller ? (
                <Link className={navLinkClass("/seller")} href="/seller">
                  {t.nav.seller}
                </Link>
              ) : null}
              {showAdmin ? (
                <Link className={navLinkClass("/admin")} href="/admin">
                  {t.nav.admin}
                </Link>
              ) : null}
              {email ? (
                <span className="topnav-pill inline-flex max-w-[16rem] items-center gap-2 truncate rounded-full px-3 py-1 text-xs font-semibold text-[var(--text-secondary)]">
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white/10 text-[10px] font-bold text-white">
                    K
                  </span>
                  <span className="truncate">{email}</span>
                </span>
              ) : null}
              <SignOutButton label={t.auth.signOut} />
            </>
          ) : (
            <>
              <Link className={navLinkClass("/login")} href="/login">
                {t.nav.login}
              </Link>
              <Link
                className={adminTheme ? "hover-lift inline-flex min-h-9 items-center justify-center rounded-full bg-[var(--accent-gradient)] px-4 text-sm font-semibold text-white" : "btn-primary min-h-9 px-4"}
                href="/register"
              >
                {t.nav.register}
              </Link>
            </>
          )}
        </nav>

        <div className="flex items-center gap-2 md:hidden">
          <CartNavLink
            className="min-h-10 border border-border bg-card font-medium hover:bg-muted-bg"
          />
          <button
            type="button"
            className="inline-flex min-h-10 min-w-10 items-center justify-center rounded-lg border border-border bg-card text-foreground transition hover:bg-muted-bg"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            onClick={() => setMenuOpen((o) => !o)}
          >
            <span className="sr-only">{menuOpen ? "Close menu" : "Open menu"}</span>
            {menuOpen ? (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={1.8} stroke="currentColor">
                <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div
          id="mobile-nav"
          className={`px-4 py-4 md:hidden fade-in ${
            adminTheme ? "topnav-admin" : "border-t border-border bg-background"
          }`}
        >
          <nav className="flex flex-col gap-1" aria-label="Mobile primary">
            <Link className={navLinkClass("/products")} href="/products">
              {t.nav.products}
            </Link>
            <CartNavLink className={navLinkClass("/cart")} />
            {isSignedIn ? (
              <>
                <Link className={navLinkClass("/orders")} href="/orders">
                  {t.nav.orders}
                </Link>
                <Link className={navLinkClass("/account")} href="/account">
                  {t.nav.account}
                </Link>
                {showSeller ? (
                  <Link className={navLinkClass("/seller")} href="/seller">
                    {t.nav.seller}
                  </Link>
                ) : null}
                {showAdmin ? (
                  <Link className={navLinkClass("/admin")} href="/admin">
                    {t.nav.admin}
                  </Link>
                ) : null}
                {email ? (
                  <p className="truncate px-3 py-2 text-xs text-muted">{email}</p>
                ) : null}
                <div className="px-3 pt-2">
                  <SignOutButton label={t.auth.signOut} />
                </div>
              </>
            ) : (
              <>
                <Link className={navLinkClass("/login")} href="/login">
                  {t.nav.login}
                </Link>
                <Link
                  className={adminTheme ? "hover-lift mx-3 mt-2 inline-flex items-center justify-center rounded-full bg-[var(--accent-gradient)] px-4 py-2 text-sm font-semibold text-white" : "btn-primary mx-3 mt-2 px-4"}
                  href="/register"
                >
                  {t.nav.register}
                </Link>
              </>
            )}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
