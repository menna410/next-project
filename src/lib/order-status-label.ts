import { en } from "@/lib/i18n/en";
import type { Dictionary } from "@/lib/i18n";

export function orderStatusLabel(
  status: string,
  t: Pick<Dictionary, "orderStatus"> = en,
): string {
  const key = status as keyof typeof t.orderStatus;
  return t.orderStatus[key] ?? status;
}

export function paymentStatusLabel(
  status: string | null | undefined,
  t: Pick<Dictionary, "paymentStatus"> = en,
): string {
  if (!status) return "";
  const key = status as keyof typeof t.paymentStatus;
  return t.paymentStatus[key] ?? status;
}

export function adminPaymentMethodLabel(
  method: string | null | undefined,
  t: Pick<Dictionary, "admin"> = en,
): string {
  if (!method) return "—";
  if (method === "cod") return t.admin.paymentCodShort;
  if (method === "stripe") return t.admin.paymentCardShort;
  return method;
}
