import { Suspense } from "react";
import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import Link from "next/link";
import { authOptions } from "@/auth/options";
import { isAdmin } from "@/lib/auth/roles";
import { AdminNav } from "@/components/admin-nav";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";
import { LayoutGrid } from "lucide-react";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = getLocaleFromCookieServer();
  const t = getDictionary(locale);
  const session = await getServerSession(authOptions);
  if (!session?.user || !isAdmin(session.user.role)) {
    redirect("/");
  }

  return (
    <div className="theme-admin admin-body admin-bg min-h-[70vh]">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[28px] glass glass-glow">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[var(--accent-primary)]/10 via-transparent to-[var(--accent-secondary)]/10" />
          <div className="relative flex min-h-[70vh] flex-col gap-8 p-5 sm:p-6 lg:flex-row lg:gap-10 lg:p-8">
            <aside className="admin-sidebar-enter shrink-0 lg:w-64 lg:self-start">
              <Link
                href="/admin"
                className="inline-flex items-center gap-2 rounded-2xl px-1 py-2 text-[10px] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]"
              >
                <LayoutGrid className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                {t.nav.admin}
              </Link>

              <div className="mt-4 rounded-3xl glass glass-glow p-3">
                <Suspense fallback={null}>
                  <AdminNav t={t.admin} />
                </Suspense>
              </div>
            </aside>

            <div className="admin-main-enter min-w-0 flex-1">
              <div className="rounded-3xl glass glass-glow p-5 sm:p-7">
                {children}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
