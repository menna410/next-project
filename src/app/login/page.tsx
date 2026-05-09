import { Suspense } from "react";
import Link from "next/link";
import { SignOutSuspended } from "@/components/sign-out-suspended";
import { LoginForm } from "./login-form";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

function LoginFormFallback() {
  return (
    <div className="h-48 animate-pulse rounded-md bg-black/5 dark:bg-white/10" />
  );
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: {
    verified?: string;
    registered?: string;
    callbackUrl?: string;
    error?: string;
  };
}) {
  const locale = getLocaleFromCookieServer();
  const dict = getDictionary(locale);
  const verified = searchParams.verified === "1";
  const registered = searchParams.registered === "1";
  const suspended = searchParams.error === "suspended";
  const defaultCallbackUrl = searchParams.callbackUrl ?? "/products";

  return (
    <main className="mx-auto flex max-w-md flex-col gap-6 px-4 py-16">
      <div>
        <h1 className="text-2xl font-semibold">{dict.auth.loginTitle}</h1>
        {verified ? (
          <p className="mt-2 text-sm text-green-700 dark:text-green-400">
            {dict.auth.verifiedOk}
          </p>
        ) : null}
        {registered && !verified ? (
          <p className="mt-2 text-sm text-black/70 dark:text-white/70">
            {dict.auth.registeredHint}
          </p>
        ) : null}
        {suspended ? (
          <p className="mt-2 text-sm text-warning">
            {dict.auth.suspended}
          </p>
        ) : null}
      </div>
      {suspended ? (
        <Suspense fallback={null}>
          <SignOutSuspended active />
        </Suspense>
      ) : null}
      <Suspense fallback={<LoginFormFallback />}>
        <LoginForm defaultCallbackUrl={defaultCallbackUrl} />
      </Suspense>
      <p className="text-center text-sm text-black/50 dark:text-white/50">
        <Link className="underline" href="/">
          {dict.auth.backHome}
        </Link>
      </p>
    </main>
  );
}
