import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { getRewardsSummary } from "@/account/queries";
import { authOptions } from "@/auth/options";
import {
  accountNewsletterOffForm,
  accountNewsletterOnForm,
} from "@/marketing/newsletter-actions";
import { BrowserNotificationsPrompt } from "@/components/browser-notifications-prompt";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function AccountRewardsPage() {
  const t = getDictionary(getLocaleFromCookieServer());
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login?callbackUrl=/account/rewards");
  const rewards = await getRewardsSummary(session.user.id);
  if (!rewards) redirect("/login");

  return (
    <div>
      <h1 className="text-2xl font-semibold">{t.account.rewardsTitle}</h1>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">
        {t.account.rewardsIntro}
      </p>

      <section className="mt-8 rounded-lg border border-black/10 p-4 dark:border-white/10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50">
          {t.account.loyaltyTitle}
        </h2>
        <p className="mt-3 text-3xl font-semibold tabular-nums">
          {rewards.loyaltyPoints}
        </p>
        <p className="mt-2 text-sm">
          Wallet credit: <strong>${rewards.walletCredit.toFixed(2)}</strong>
        </p>
        <p className="mt-2 text-xs text-black/55 dark:text-white/55">
          {t.account.loyaltyRate}
        </p>
      </section>

      <section className="mt-8 rounded-lg border border-black/10 p-4 dark:border-white/10">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-black/50 dark:text-white/50">
          {t.account.newsletterTitle}
        </h2>
        <p className="mt-2 text-sm text-black/65 dark:text-white/65">
          {t.account.newsletterStatus}:{" "}
          <strong>
            {rewards.newsletterOptIn
              ? t.account.subscribed
              : t.account.notSubscribed}
          </strong>
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {rewards.newsletterOptIn ? (
            <form action={accountNewsletterOffForm}>
              <button
                type="submit"
                className="rounded-md border border-black/15 px-3 py-2 text-sm dark:border-white/20"
              >
                {t.account.newsletterUnsubscribe}
              </button>
            </form>
          ) : (
            <form action={accountNewsletterOnForm}>
              <button
                type="submit"
                className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
              >
                {t.account.newsletterSubscribe}
              </button>
            </form>
          )}
        </div>
        <p className="mt-3 text-xs text-black/50 dark:text-white/50">
          {t.account.newsletterNote}
        </p>
      </section>

      <div className="mt-8">
        <p className="mb-2 text-xs text-black/60 dark:text-white/60">
          Push notifications status:{" "}
          <strong>
            {rewards.pushNotificationsEnabled ? "Enabled" : "Not enabled"}
          </strong>
        </p>
        <BrowserNotificationsPrompt />
      </div>
    </div>
  );
}





