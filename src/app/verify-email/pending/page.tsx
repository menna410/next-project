import Link from "next/link";
import { connectDB } from "@/lib/db/mongoose";
import { User } from "@/models/User";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export const dynamic = "force-dynamic";

function buildVerificationLink(token: string): string {
  const base =
    process.env.NEXTAUTH_URL?.replace(/\/$/, "") ?? "http://localhost:3000";
  return `${base}/verify-email?token=${encodeURIComponent(token)}`;
}

export default async function VerifyPendingPage({
  searchParams,
}: {
  searchParams: { email?: string };
}) {
  const rawEmail = searchParams.email;
  const t = getDictionary(getLocaleFromCookieServer());
  const emailAddr = rawEmail
    ? decodeURIComponent(rawEmail).toLowerCase()
    : "";

  let devVerificationLink: string | null = null;
  const showDevVerificationLink =
    process.env.MOCK_EMAIL_VERIFICATION !== "false" && Boolean(emailAddr);

  if (showDevVerificationLink && emailAddr) {
    await connectDB();
    const user = await User.findOne({ email: emailAddr }).select(
      "+verificationToken",
    );
    if (user?.verificationToken) {
      devVerificationLink = buildVerificationLink(user.verificationToken);
    }
  }

  return (
    <main className="mx-auto flex max-w-md flex-col gap-6 px-4 py-16">
      <div>
        <h1 className="text-2xl font-semibold">{t.verifyEmail.title}</h1>
        <p className="mt-2 text-sm text-black/70 dark:text-white/70">
          {t.verifyEmail.sentTo}{" "}
          {emailAddr ? <strong>{emailAddr}</strong> : t.verifyEmail.yourAddress}
          . {t.verifyEmail.afterVerify}
        </p>
      </div>

      {devVerificationLink ? (
        <section className="rounded-lg border border-warning/40 bg-warning/10 p-4 text-sm">
          <p className="font-medium text-warning">
            {t.verifyEmail.devTitle}
          </p>
          <p className="mt-2 break-all text-warning/90">
            {t.verifyEmail.devBody}{" "}
            <Link className="underline" href={devVerificationLink}>
              {devVerificationLink}
            </Link>
          </p>
        </section>
      ) : null}

      <p className="text-sm text-black/60 dark:text-white/60">
        <Link className="underline" href="/login">
          {t.verifyEmail.backLogin}
        </Link>
      </p>
    </main>
  );
}





