import Link from "next/link";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default function NewsletterPage({
  searchParams,
}: {
  searchParams: { subscribed?: string; error?: string };
}) {
  const ok = searchParams.subscribed === "1";
  const t = getDictionary(getLocaleFromCookieServer());
  const err = searchParams.error;

  return (
    <main className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="text-xl font-semibold">{t.newsletterPage.title}</h1>
      {ok ? (
        <p className="mt-4 text-sm text-green-700 dark:text-green-400">
          {t.newsletterPage.subscribed}
        </p>
      ) : null}
      {err ? (
        <p className="mt-4 text-sm text-red-600 dark:text-red-400">
          {t.newsletterPage.errorPrefix} {err}
        </p>
      ) : null}
      {!ok && !err ? (
        <p className="mt-4 text-sm text-black/65 dark:text-white/65">
          {t.newsletterPage.hint}
        </p>
      ) : null}
      <Link href="/" className="mt-8 inline-block text-sm underline">
        {t.newsletterPage.home}
      </Link>
    </main>
  );
}





