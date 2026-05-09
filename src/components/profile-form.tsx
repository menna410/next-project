"use client";

import { useFormState, useFormStatus } from "react-dom";
import {
  updateProfile,
  type ProfileActionState,
} from "@/account/profile-actions";
import { useClientDictionary } from "@/lib/i18n/client";

function SubmitButton({ saveLabel, savingLabel }: { saveLabel: string; savingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background disabled:opacity-60"
    >
      {pending ? savingLabel : saveLabel}
    </button>
  );
}

export function ProfileForm({
  initial,
}: {
  initial: {
    name: string;
    phone: string;
    addressLine1: string;
    addressLine2: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
}) {
  const t = useClientDictionary();
  const [state, formAction] = useFormState<ProfileActionState, FormData>(
    updateProfile,
    {},
  );

  return (
    <form action={formAction} className="grid max-w-xl gap-4">
      <label className="flex flex-col gap-1 text-sm">
        <span>{t.profileForm.displayName}</span>
        <input
          name="name"
          type="text"
          defaultValue={initial.name}
          maxLength={120}
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span>{t.profileForm.phone}</span>
        <input
          name="phone"
          type="tel"
          defaultValue={initial.phone}
          maxLength={40}
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span>{t.profileForm.address1}</span>
        <input
          name="addressLine1"
          type="text"
          defaultValue={initial.addressLine1}
          maxLength={200}
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
        />
      </label>
      <label className="flex flex-col gap-1 text-sm">
        <span>{t.profileForm.address2}</span>
        <input
          name="addressLine2"
          type="text"
          defaultValue={initial.addressLine2}
          maxLength={200}
          className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
        />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm">
          <span>{t.profileForm.city}</span>
          <input
            name="city"
            type="text"
            defaultValue={initial.city}
            maxLength={100}
            className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span>{t.profileForm.state}</span>
          <input
            name="state"
            type="text"
            defaultValue={initial.state}
            maxLength={100}
            className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
          />
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-sm">
          <span>{t.profileForm.postal}</span>
          <input
            name="postalCode"
            type="text"
            defaultValue={initial.postalCode}
            maxLength={30}
            className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm">
          <span>{t.profileForm.country}</span>
          <input
            name="country"
            type="text"
            defaultValue={initial.country}
            maxLength={100}
            className="rounded-md border border-black/15 bg-transparent px-3 py-2 dark:border-white/20"
          />
        </label>
      </div>
      {state.error ? (
        <p className="text-sm text-red-600 dark:text-red-400">{state.error}</p>
      ) : null}
      {state.ok ? (
        <p className="text-sm text-green-700 dark:text-green-400">{t.profileForm.saved}</p>
      ) : null}
      <SubmitButton saveLabel={t.profileForm.save} savingLabel={t.profileForm.saving} />
    </form>
  );
}
