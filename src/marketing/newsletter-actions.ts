"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth/options";
import {
  subscribeNewsletterByEmail,
  setUserNewsletterPreference,
} from "@/marketing/newsletter";

export async function subscribeNewsletterFooterForm(formData: FormData) {
  const email = String(formData.get("email") ?? "").trim();
  const r = await subscribeNewsletterByEmail(email);
  if (!r.ok) {
    redirect(`/newsletter?error=${encodeURIComponent(r.error)}`);
  }
  redirect("/newsletter?subscribed=1");
}

export async function accountNewsletterOnForm() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");
  await setUserNewsletterPreference(session.user.id, true);
  revalidatePath("/account/rewards");
}

export async function accountNewsletterOffForm() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) redirect("/login");
  await setUserNewsletterPreference(session.user.id, false);
  revalidatePath("/account/rewards");
}
