"use client";

import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { toggleWishlist } from "@/account/wishlist-actions";
import { useClientDictionary } from "@/lib/i18n/client";

export function WishlistToggle({
  productId,
  initialInWishlist,
}: {
  productId: string;
  initialInWishlist: boolean;
}) {
  const t = useClientDictionary();
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const label = initialInWishlist
    ? t.wishlistToggle.saved
    : t.wishlistToggle.save;

  function onClick() {
    startTransition(async () => {
      await toggleWishlist(productId);
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      disabled={pending}
      onClick={onClick}
      className="inline-flex items-center gap-2 rounded-full border border-black/15 px-4 py-2 text-sm hover:bg-black/[0.04] disabled:opacity-50 dark:border-white/20 dark:hover:bg-white/5"
      aria-pressed={initialInWishlist}
    >
      <span aria-hidden>{initialInWishlist ? "♥" : "♡"}</span>
      {pending ? "…" : label}
    </button>
  );
}
