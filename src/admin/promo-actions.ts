"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { getAdminSession } from "@/lib/admin/session";
import { createPromo, deletePromo, updatePromo } from "@/lib/admin/promocodes";

export async function adminPromoCreateForm(formData: FormData) {
  const s = await getAdminSession();
  if (!s) redirect("/");
  const code = String(formData.get("code") ?? "");
  const kind = String(formData.get("kind") ?? "percent") as "percent" | "fixed";
  const value = Number(formData.get("value"));
  const minSubtotal = Number(formData.get("minSubtotal") ?? "0");
  const active = formData.has("active");
  const expiresRaw = String(formData.get("expiresAt") ?? "").trim();
  let expiresAt: Date | null = null;
  if (expiresRaw) {
    const d = new Date(expiresRaw);
    if (!Number.isNaN(d.getTime())) expiresAt = d;
  }
  const r = await createPromo({
    code,
    kind: kind === "fixed" ? "fixed" : "percent",
    value: Number.isFinite(value) ? value : 0,
    minSubtotal: Number.isFinite(minSubtotal) ? minSubtotal : 0,
    active,
    expiresAt,
  });
  if (!r.ok) {
    redirect(
      `/admin/discounts?toast=${encodeURIComponent(r.error ?? "Promo create failed")}&toastType=error`,
    );
  }
  revalidatePath("/admin/discounts");
  redirect("/admin/discounts?toast=Promo%20created&toastType=success");
}

export async function adminPromoDeleteForm(formData: FormData) {
  const s = await getAdminSession();
  if (!s) redirect("/");
  const id = String(formData.get("id") ?? "");
  if (!id) {
    redirect("/admin/discounts?toast=Invalid%20promo&toastType=error");
  }
  const r = await deletePromo(id);
  if (!r.ok) {
    redirect(
      `/admin/discounts?toast=${encodeURIComponent(r.error ?? "Promo delete failed")}&toastType=error`,
    );
  }
  revalidatePath("/admin/discounts");
  redirect("/admin/discounts?toast=Promo%20deleted&toastType=success");
}

export async function adminPromoUpdateForm(formData: FormData) {
  const s = await getAdminSession();
  if (!s) redirect("/");
  const id = String(formData.get("id") ?? "");
  if (!id) {
    redirect("/admin/discounts?toast=Invalid%20promo&toastType=error");
  }
  const kind = String(formData.get("kind") ?? "percent") as "percent" | "fixed";
  const value = Number(formData.get("value"));
  const minSubtotal = Number(formData.get("minSubtotal") ?? "0");
  const active = formData.has("active");
  const expiresRaw = String(formData.get("expiresAt") ?? "").trim();
  let expiresAt: Date | null = null;
  if (expiresRaw) {
    const d = new Date(expiresRaw);
    if (!Number.isNaN(d.getTime())) expiresAt = d;
  }
  const r = await updatePromo(id, {
    kind: kind === "fixed" ? "fixed" : "percent",
    value: Number.isFinite(value) ? value : 0,
    minSubtotal: Number.isFinite(minSubtotal) ? minSubtotal : 0,
    active,
    expiresAt,
  });
  if (!r.ok) {
    redirect(
      `/admin/discounts?toast=${encodeURIComponent(r.error ?? "Promo update failed")}&toastType=error`,
    );
  }
  revalidatePath("/admin/discounts");
  redirect("/admin/discounts?toast=Promo%20updated&toastType=success");
}
