import Link from "next/link";
import { unsubscribeNewsletterByToken } from "@/marketing/newsletter";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function NewsletterUnsubscribePage({
  params,
}: {
  params: { token: string };
}) {
  const r = await unsubscribeNewsletterByToken(params.token);
  const t = getDictionary(getLocaleFromCookieServer());

  return (
    <main className="mx-auto max-w-md px-4 py-16 text-center">
      <h1 className="text-xl font-semibold">{t.unsubscribe.title}</h1>
      {r.ok ? (
        <p className="mt-4 text-sm text-black/75 dark:text-white/75">
          {t.unsubscribe.ok}
        </p>
      ) : (
        <p className="mt-4 text-sm text-red-600 dark:text-red-400">{r.error}</p>
      )}
      <Link href="/" className="mt-8 inline-block text-sm underline">
        {t.unsubscribe.home}
      </Link>
    </main>
  );
}





