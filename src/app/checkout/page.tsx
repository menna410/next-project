import { redirect } from "next/navigation";
import { getServerSession } from "next-auth/next";
import { getProfileFields } from "@/account/queries";
import { authOptions } from "@/auth/options";
import { getCartLines } from "@/cart/actions";
import { CheckoutView } from "@/components/checkout-view";

export const dynamic = "force-dynamic";

export default async function CheckoutPage() {
  const session = await getServerSession(authOptions);
  const authed = !!session?.user?.id;
  const accountEmail = session?.user?.email ?? null;

  let memberLines: Awaited<ReturnType<typeof getCartLines>> = [];
  let profile = null;

  if (authed && session.user.id) {
    const [lines, userProfile] = await Promise.all([
      getCartLines(),
      getProfileFields(session.user.id),
    ]);
    memberLines = lines;
    if (!memberLines.length) {
      redirect("/cart");
    }
    profile = userProfile;
  }

  return (
    <CheckoutView
      isAuthenticated={authed}
      memberLines={memberLines}
      profile={profile}
      accountEmail={accountEmail}
    />
  );
}
