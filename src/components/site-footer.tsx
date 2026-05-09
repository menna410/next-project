import Link from "next/link";
import { subscribeNewsletterFooterForm } from "@/marketing/newsletter-actions";
import { getDictionary } from "@/lib/i18n";

export function SiteFooter() {
  const t = getDictionary();
  return (
    <footer className="mt-auto border-t border-border bg-card">
      <div className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-16 sm:flex-row sm:items-start sm:justify-between sm:px-8 lg:px-12">
        <div>
          <p className="text-sm font-semibold tracking-tight text-primary">
            {t.footer.brand}
          </p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted">
            {t.footer.tagline}
          </p>
        </div>
        <div className="w-full max-w-sm rounded-2xl border border-border bg-background p-5 shadow-card">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted">
            {t.footer.newsletterFormTitle}
          </p>
          <form
            action={subscribeNewsletterFooterForm}
            className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-stretch"
          >
            <input
              name="email"
              type="email"
              required
              placeholder={t.footer.emailPlaceholder}
              className="min-h-11 min-w-0 flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground"
            />
            <button
              type="submit"
              className="btn-primary shrink-0 px-5"
            >
              {t.footer.subscribe}
            </button>
          </form>
          <p className="mt-3 text-xs text-muted">
            <Link href="/newsletter" className="font-medium underline underline-offset-2">
              {t.footer.helpLink}
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
