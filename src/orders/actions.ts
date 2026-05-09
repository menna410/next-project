"use server";

import mongoose from "mongoose";
import { getServerSession } from "next-auth/next";
import { connectDB } from "@/lib/db/mongoose";
import { Order } from "@/models/Order";
import { Payment } from "@/models/Payment";
import { authOptions } from "@/auth/options";

export type OrderSummary = {
  id: string;
  total: number;
  status: string;
  createdAt: string;
  itemCount: number;
  items: OrderLineDetail[];
};

export type OrderLineDetail = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  product?: {
    id: string;
    slug: string;
    name: string;
    price: number;
    imageUrl?: string;
  };
};

export type OrderShippingAddress = {
  email: string;
  name: string;
  phone: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export type OrderDetail = {
  id: string;
  total: number;
  status: string;
  createdAt: string;
  items: OrderLineDetail[];
  subtotal?: number;
  shipping?: number;
  tax?: number;
  discount?: number;
  paymentMethod?: string;
  paymentStatus?: string;
  stripeMockPaymentIntentId?: string;
  promoCodeApplied?: string;
  shippingAddress?: OrderShippingAddress;
  /** True when stored before checkout breakdown fields existed */
  legacyPricing?: boolean;
};

function normalizeOrderItem(item: {
  productId:
    | { _id?: { toString(): string }; slug?: string; name?: string; price?: number; images?: string[] }
    | { toString(): string };
  name: string;
  price: number;
  quantity: number;
}): OrderLineDetail {
  const rawProduct = item.productId as {
    _id?: { toString(): string };
    slug?: string;
    name?: string;
    price?: number;
    images?: string[];
  };
  const isPopulated = typeof rawProduct === "object" && !!rawProduct && "_id" in rawProduct;
  const productId = isPopulated
    ? rawProduct._id?.toString() ?? ""
    : (item.productId as { toString(): string }).toString();
  return {
    productId,
    name: item.name,
    price: item.price,
    quantity: item.quantity,
    ...(isPopulated
      ? {
          product: {
            id: rawProduct._id?.toString() ?? "",
            slug: rawProduct.slug ?? "",
            name: rawProduct.name ?? item.name,
            price: rawProduct.price ?? item.price,
            imageUrl:
              Array.isArray(rawProduct.images) && rawProduct.images.length > 0
                ? rawProduct.images[0]
                : undefined,
          },
        }
      : {}),
  };
}

export async function getMyOrderById(
  orderId: string,
): Promise<OrderDetail | null> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;
  if (!mongoose.Types.ObjectId.isValid(orderId)) return null;
  if (!mongoose.Types.ObjectId.isValid(session.user.id)) return null;
  await connectDB();
  const o = await Order.findOne({
    _id: orderId,
    userId: new mongoose.Types.ObjectId(session.user.id),
  })
    .populate("items.productId", "name slug price images")
    .lean();
  if (!o) return null;
  const payment = await Payment.findOne({ orderId: o._id }).lean();
  const items = (
    o.items as {
      productId:
        | { _id?: { toString(): string }; slug?: string; name?: string; price?: number; images?: string[] }
        | { toString(): string };
      name: string;
      price: number;
      quantity: number;
    }[]
  ).map(normalizeOrderItem);

  const legacy =
    o.subtotal === undefined ||
    o.subtotal === null ||
    o.shipping === undefined ||
    o.tax === undefined;

  type Ship = OrderShippingAddress;
  const rawShip = o.shippingAddress as Ship | undefined;

  return {
    id: o._id.toString(),
    total: o.total,
    status: o.status,
    createdAt: (o.createdAt as Date).toISOString(),
    items,
    legacyPricing: legacy,
    ...(!legacy
      ? {
          subtotal: o.subtotal,
          shipping: o.shipping,
          tax: o.tax,
          discount: o.discount ?? 0,
          paymentMethod: o.paymentMethod,
          paymentStatus:
            (payment?.status as string | undefined) ?? o.paymentStatus,
          stripeMockPaymentIntentId:
            o.stripeMockPaymentIntentId || undefined,
          promoCodeApplied: o.promoCodeApplied || undefined,
        }
      : {}),
    ...(rawShip && typeof rawShip.email === "string"
      ? { shippingAddress: rawShip }
      : {}),
  };
}

export async function listMyOrders(): Promise<OrderSummary[]> {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return [];
  if (!mongoose.Types.ObjectId.isValid(session.user.id)) return [];
  await connectDB();
  const orders = await Order.find({
    userId: new mongoose.Types.ObjectId(session.user.id),
  })
    .populate("items.productId", "name slug price images")
    .sort({ createdAt: -1 })
    .lean();
  return orders.map((o) => ({
    id: o._id.toString(),
    total: o.total,
    status: o.status,
    createdAt: (o.createdAt as Date).toISOString(),
    itemCount: (o.items as { quantity: number }[]).reduce(
      (n: number, i: { quantity: number }) => n + i.quantity,
      0,
    ),
    items: (
      o.items as {
        productId:
          | { _id?: { toString(): string }; slug?: string; name?: string; price?: number; images?: string[] }
          | { toString(): string };
        name: string;
        price: number;
        quantity: number;
      }[]
    ).map(normalizeOrderItem),
  }));
}
