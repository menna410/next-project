import { LoadingPage } from "@/components/ui/loading-page";
import { getDictionary } from "@/lib/i18n";
import { getLocaleFromCookieServer } from "@/lib/i18n/server";

export default function AccountLoading() {
  const t = getDictionary(getLocaleFromCookieServer());
  return <LoadingPage label={t.accountShell.asideTitle} />;
}
