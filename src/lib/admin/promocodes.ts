import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongoose";
import { PromoCode } from "@/models/PromoCode";

export type AdminPromoRow = {
  id: string;
  code: string;
  kind: "percent" | "fixed";
  value: number;
  minSubtotal: number;
  active: boolean;
  expiresAt: string | null;
};

export async function listPromosForAdmin(): Promise<AdminPromoRow[]> {
  await connectDB();
  const docs = await PromoCode.find({}).sort({ code: 1 }).lean();
  return docs.map((p) => ({
    id: p._id.toString(),
    code: p.code,
    kind: p.kind as "percent" | "fixed",
    value: p.value,
    minSubtotal: p.minSubtotal ?? 0,
    active: p.active,
    expiresAt: p.expiresAt ? (p.expiresAt as Date).toISOString() : null,
  }));
}

export async function createPromo(input: {
  code: string;
  kind: "percent" | "fixed";
  value: number;
  minSubtotal?: number;
  active?: boolean;
  expiresAt?: Date | string | null;
}): Promise<{ ok: true; id: string } | { ok: false; error: string }> {
  await connectDB();
  const code = input.code.trim().toUpperCase();
  if (!code) return { ok: false, error: "Code required" };
  try {
    const doc = await PromoCode.create({
      code,
      kind: input.kind,
      value: input.value,
      minSubtotal: input.minSubtotal ?? 0,
      active: input.active ?? true,
      expiresAt: input.expiresAt ? new Date(input.expiresAt) : null,
    });
    return { ok: true, id: doc._id.toString() };
  } catch {
    return { ok: false, error: "Duplicate code or invalid data" };
  }
}

export async function updatePromo(
  id: string,
  patch: Partial<{
    kind: "percent" | "fixed";
    value: number;
    minSubtotal: number;
    active: boolean;
    expiresAt: Date | string | null;
  }>,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return { ok: false, error: "Invalid id" };
  }
  await connectDB();
  const doc = await PromoCode.findById(id);
  if (!doc) return { ok: false, error: "Not found" };
  if (patch.kind !== undefined) doc.kind = patch.kind;
  if (patch.value !== undefined) doc.value = patch.value;
  if (patch.minSubtotal !== undefined) doc.minSubtotal = patch.minSubtotal;
  if (patch.active !== undefined) doc.active = patch.active;
  if (patch.expiresAt !== undefined) {
    doc.expiresAt =
      patch.expiresAt === null ? null : new Date(patch.expiresAt);
  }
  await doc.save();
  return { ok: true };
}

export async function deletePromo(
  id: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return { ok: false, error: "Invalid id" };
  }
  await connectDB();
  const r = await PromoCode.deleteOne({ _id: id });
  if (r.deletedCount === 0) return { ok: false, error: "Not found" };
  return { ok: true };
}
