import { randomBytes } from "crypto";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongoose";
import { logNewsletterLifecycle } from "@/lib/marketing/newsletter-log";
import { NewsletterSubscriber } from "@/models/NewsletterSubscriber";
import { User } from "@/models/User";

export async function subscribeNewsletterByEmail(
  email: string,
  opts?: { userId?: string },
): Promise<{ ok: true } | { ok: false; error: string }> {
  const normalized = email.trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalized)) {
    return { ok: false, error: "Invalid email address." };
  }
  await connectDB();
  let token = randomBytes(18).toString("hex");
  const existing = await NewsletterSubscriber.findOne({ email: normalized });
  if (existing) {
    existing.active = true;
    if (opts?.userId) {
      existing.userId = new mongoose.Types.ObjectId(opts.userId);
    }
    if (!existing.unsubscribeToken) {
      existing.unsubscribeToken = token;
    } else {
      token = existing.unsubscribeToken;
    }
    await existing.save();
  } else {
    await NewsletterSubscriber.create({
      email: normalized,
      active: true,
      unsubscribeToken: token,
      ...(opts?.userId
        ? { userId: new mongoose.Types.ObjectId(opts.userId) }
        : {}),
    });
  }
  logNewsletterLifecycle("welcome", normalized, {
    unsubscribePath: `/newsletter/unsubscribe/${token}`,
  });
  return { ok: true };
}

export async function unsubscribeNewsletterByToken(
  token: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!token || token.length < 8) {
    return { ok: false, error: "Invalid link." };
  }
  await connectDB();
  const sub = await NewsletterSubscriber.findOne({ unsubscribeToken: token });
  if (!sub) return { ok: false, error: "This link is invalid or has expired." };
  sub.active = false;
  await sub.save();
  logNewsletterLifecycle("unsubscribed", sub.email);
  await User.updateMany(
    { email: sub.email },
    { $set: { newsletterOptIn: false } },
  );
  return { ok: true };
}

export async function setUserNewsletterPreference(
  userId: string,
  optIn: boolean,
): Promise<void> {
  await connectDB();
  const user = await User.findById(userId).select("email").lean();
  if (!user?.email) return;
  await User.updateOne({ _id: userId }, { $set: { newsletterOptIn: optIn } });
  if (optIn) {
    await subscribeNewsletterByEmail(user.email, { userId });
  } else {
    await NewsletterSubscriber.updateOne(
      { email: user.email },
      { $set: { active: false } },
    );
    logNewsletterLifecycle("unsubscribed", user.email);
  }
}
