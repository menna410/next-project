import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import mongoose from "mongoose";
import { z } from "zod";
import { listWishlistForUser } from "@/account/queries";
import { connectDB } from "@/lib/db/mongoose";
import { Product } from "@/models/Product";
import { Wishlist } from "@/models/Wishlist";
import { authOptions } from "@/auth/options";

export const dynamic = "force-dynamic";

export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const items = await listWishlistForUser(session.user.id);
  return NextResponse.json({ items });
}

const postSchema = z.object({
  productId: z.string().min(1),
});

/** Toggle wishlist: returns { inWishlist: boolean } */
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }
  const parsed = postSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid body" }, { status: 400 });
  }
  const { productId } = parsed.data;
  if (!mongoose.Types.ObjectId.isValid(productId)) {
    return NextResponse.json({ error: "Invalid productId" }, { status: 400 });
  }
  await connectDB();
  const uid = new mongoose.Types.ObjectId(session.user.id);
  const pid = new mongoose.Types.ObjectId(productId);
  const product = await Product.findOne({ _id: pid, isActive: true });
  if (!product) {
    return NextResponse.json({ error: "Product not found" }, { status: 404 });
  }
  const existing = await Wishlist.findOne({ userId: uid, productId: pid });
  if (existing) {
    await Wishlist.deleteOne({ _id: existing._id });
    return NextResponse.json({ inWishlist: false });
  }
  try {
    await Wishlist.create({ userId: uid, productId: pid });
  } catch {
    return NextResponse.json({ error: "Could not add" }, { status: 400 });
  }
  return NextResponse.json({ inWishlist: true });
}
