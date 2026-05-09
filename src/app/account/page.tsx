import { getServerSession } from "next-auth/next";
import { redirect } from "next/navigation";
import { getProfileFields } from "@/account/queries";
import { authOptions } from "@/auth/options";
import { ProfileForm } from "@/components/profile-form";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

export default async function AccountProfilePage() {
  const locale = getLocaleFromCookieServer();
  const dict = getDictionary(locale);
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login?callbackUrl=/account");
  const initial = await getProfileFields(session.user.id);
  if (!initial) redirect("/login");

  return (
    <div>
      <h1 className="text-2xl font-semibold">{dict.account.profileTitle}</h1>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">
        {dict.account.profileIntro}
      </p>
      <div className="mt-8">
        <ProfileForm initial={initial} />
      </div>
    </div>
  );
}
