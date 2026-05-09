"use server";

import { revalidatePath } from "next/cache";
import { getServerSession } from "next-auth/next";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db/mongoose";
import { Product } from "@/models/Product";
import { Wishlist } from "@/models/Wishlist";
import { authOptions } from "@/auth/options";

export type WishlistActionState = { error?: string; ok?: boolean; inWishlist?: boolean };

export async function toggleWishlist(productId: string): Promise<WishlistActionState> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return { error: "Sign in required" };
  if (!mongoose.Types.ObjectId.isValid(productId)) {
    return { error: "Invalid product" };
  }
  await connectDB();
  const uid = new mongoose.Types.ObjectId(session.user.id);
  const pid = new mongoose.Types.ObjectId(productId);
  const product = await Product.findOne({ _id: pid, isActive: true });
  if (!product) return { error: "Product not found" };
  const existing = await Wishlist.findOne({ userId: uid, productId: pid });
  if (existing) {
    await Wishlist.deleteOne({ _id: existing._id });
    revalidatePath("/account/wishlist");
    revalidatePath("/products");
    revalidatePath(`/products/${product.slug}`);
    return { ok: true, inWishlist: false };
  }
  try {
    await Wishlist.create({ userId: uid, productId: pid });
  } catch {
    return { error: "Could not add to wishlist" };
  }
  revalidatePath("/account/wishlist");
  revalidatePath("/products");
  revalidatePath(`/products/${product.slug}`);
  return { ok: true, inWishlist: true };
}

export async function removeWishlistRowFromForm(
  formData: FormData,
): Promise<void> {
  const productId = formData.get("productId");
  if (typeof productId !== "string" || !productId) return;
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return;
  if (!mongoose.Types.ObjectId.isValid(productId)) return;
  await connectDB();
  const pid = new mongoose.Types.ObjectId(productId);
  await Wishlist.deleteOne({
    userId: new mongoose.Types.ObjectId(session.user.id),
    productId: pid,
  });
  const p = await Product.findById(pid).select("slug").lean();
  revalidatePath("/account/wishlist");
  revalidatePath("/products");
  if (p?.slug) {
    revalidatePath(`/products/${p.slug}`);
  }
}
