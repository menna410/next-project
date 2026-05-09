import { getServerSession } from "next-auth/next";
import { authOptions } from "@/auth/options";
import { isAdmin, isStaff } from "@/lib/auth/roles";
import { SiteHeaderInner } from "@/components/site-header-inner";
import { getDictionary } from "@/lib/i18n";

export async function SiteHeader() {
  const session = await getServerSession(authOptions);
  const role = session?.user?.role;
  const t = getDictionary();

  return (
    <SiteHeaderInner
      t={t}
      isSignedIn={!!session?.user}
      email={session?.user?.email ?? null}
      showSeller={isStaff(role)}
      showAdmin={isAdmin(role)}
    />
  );
}
