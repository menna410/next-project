import { Order } from "@/models/Order";
import { User } from "@/models/User";
import { normalizeLocale } from "@/lib/i18n";

type OrderEmailEvent = "order_placed" | "order_status_updated";

export async function notifyOrderByEmail(params: {
  orderId: string;
  event: OrderEmailEvent;
  status?: string;
}): Promise<void> {
  const order = await Order.findById(params.orderId)
    .select("_id total status paymentMethod paymentStatus shippingAddress userId")
    .lean();
  if (!order) return;

  const email = (order.shippingAddress as { email?: string } | undefined)?.email?.trim();
  if (!email) {
    console.info(
      "[order-email] skipped: missing email",
      JSON.stringify({ orderId: params.orderId, event: params.event }),
    );
    return;
  }

  let locale = "en";
  if (order.userId) {
    const u = await User.findById(order.userId).select("preferredLocale").lean();
    locale = normalizeLocale((u?.preferredLocale as string | undefined) ?? "en");
  }
  const labels =
    locale === "ar"
      ? { placed: "تم استلام طلبك", status: "تحديث حالة الطلب" }
      : { placed: "Your order was placed", status: "Order status updated" };

  const payload = {
    event: params.event,
    locale,
    subject:
      params.event === "order_placed" ? labels.placed : labels.status,
    to: email,
    orderId: order._id.toString(),
    status: params.status ?? order.status,
    total: order.total,
    paymentMethod: order.paymentMethod,
    paymentStatus: order.paymentStatus,
  };

  const webhook = process.env.ORDER_EMAIL_WEBHOOK_URL?.trim();
  if (!webhook) {
    // Fallback for environments without email provider wiring.
    console.info("[order-email] preview", JSON.stringify(payload));
    return;
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(process.env.ORDER_EMAIL_WEBHOOK_TOKEN
          ? { Authorization: `Bearer ${process.env.ORDER_EMAIL_WEBHOOK_TOKEN}` }
          : {}),
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) {
      console.error(
        "[order-email] webhook failed",
        JSON.stringify({ status: res.status, orderId: payload.orderId }),
      );
    }
  } catch (error) {
    console.error("[order-email] webhook error", error);
  }
}
