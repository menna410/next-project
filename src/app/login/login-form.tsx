"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useFormState, useFormStatus } from "react-dom";
import { signIn } from "next-auth/react";
import { resendVerificationEmail, type ResendState } from "@/auth/actions";
import { useClientDictionary } from "@/lib/i18n/client";

function ResendSubmit({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full border border-black/15 px-4 py-2 text-sm dark:border-white/20 disabled:opacity-60"
    >
      {pending ? pendingLabel : label}
    </button>
  );
}

function ResendBlock({ dict }: { dict: ReturnType<typeof useClientDictionary> }) {
  const [state, formAction] = useFormState<ResendState, FormData>(
    resendVerificationEmail,
    {},
  );

  return (
    <div className="rounded-lg border border-black/10 p-4 dark:border-white/10">
      <p className="text-sm font-medium">{dict.auth.resendTitle}</p>
      <p className="mt-1 text-xs text-black/55 dark:text-white/55">{dict.auth.resendHint}</p>
      <form action={formAction} className="mt-3 flex flex-col gap-2 sm:flex-row">
        <input
          name="email"
          type="email"
          required
          placeholder="name@example.com"
          className="flex-1 rounded-md border border-black/15 bg-transparent px-3 py-2 text-sm dark:border-white/20"
        />
        <ResendSubmit label={dict.auth.resendSubmit} pendingLabel={dict.auth.resendSending} />
      </form>
      {state.error ? (
        <p className="mt-2 text-sm text-red-600 dark:text-red-400">{state.error}</p>
      ) : null}
      {state.ok && state.previewVerificationUrl ? (
        <p className="mt-2 break-all text-xs text-green-800 dark:text-green-300">
          {dict.auth.verificationLinkLabel}{" "}
          <Link className="underline" href={state.previewVerificationUrl}>
            {state.previewVerificationUrl}
          </Link>
        </p>
      ) : null}
    </div>
  );
}

export function LoginForm({
  defaultCallbackUrl,
}: {
  defaultCallbackUrl: string;
}) {
  const dict = useClientDictionary();
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") ?? defaultCallbackUrl;
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setPending(true);
    const form = e.currentTarget;
    const email = (form.elements.namedItem("email") as HTMLInputElement).value;
    const password = (form.elements.namedItem("password") as HTMLInputElement)
      .value;
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    setPending(false);
    if (res?.error) {
      if (res.error === "EmailNotVerified") {
        setError(dict.auth.verifyEmailFirst);
      } else {
        setError(dict.auth.invalidCredentials);
      }
      return;
    }
    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <div className="flex flex-col gap-8">
      <form onSubmit={onSubmit} className="flex flex-col gap-4">
        <label className="flex flex-col gap-1 text-sm">
          <span>{dict.auth.email}</span>
          <input
            name="email"
            type="email"
            required
            autoComplete="email"
            className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span>{dict.auth.password}</span>
          <input
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
          />
        </label>
        {error ? (
          <p className="text-sm text-red-600 dark:text-red-400" role="alert">
            {error}
          </p>
        ) : null}
        <button
          type="submit"
          disabled={pending}
          className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background disabled:opacity-60"
        >
          {pending ? dict.auth.signingIn : dict.auth.signIn}
        </button>
        <p className="text-sm text-black/60 dark:text-white/60">
          {dict.auth.newUser}{" "}
          <Link className="underline" href="/register">
            {dict.auth.createAccount}
          </Link>
        </p>
      </form>

      <ResendBlock dict={dict} />
    </div>
  );
}
