import { connectDB } from "@/lib/db/mongoose";
import { PromoCode } from "@/models/PromoCode";

const SEED = [
  { code: "SAVE10", kind: "percent" as const, value: 10, minSubtotal: 0 },
  { code: "FLAT5", kind: "fixed" as const, value: 5, minSubtotal: 20 },
  { code: "WELCOME15", kind: "percent" as const, value: 15, minSubtotal: 50 },
];

export async function ensureDefaultPromoCodes(): Promise<void> {
  await connectDB();
  const count = await PromoCode.countDocuments();
  if (count > 0) return;
  await PromoCode.insertMany(
    SEED.map((p) => ({
      ...p,
      active: true,
      expiresAt: null,
    })),
  );
}
