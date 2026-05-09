"use client";

import { useState } from "react";
import { useClientDictionary } from "@/lib/i18n/client";

export function BrowserNotificationsPrompt() {
  const t = useClientDictionary();
  const [msg, setMsg] = useState<string | null>(null);

  async function requestAndSendTest() {
    setMsg(null);
    if (typeof window === "undefined" || !("Notification" in window)) {
      setMsg(t.notifications.denied);
      return;
    }
    const permission = await Notification.requestPermission();
    if (permission !== "granted") {
      void fetch("/api/account/notifications", { method: "DELETE" }).catch(() => {});
      setMsg(t.notifications.denied);
      return;
    }
    void fetch("/api/account/notifications", { method: "POST" }).catch(() => {});
    new Notification(t.notifications.testTitle, {
      body: t.notifications.testBody,
    });
    setMsg(t.notifications.sentOk);
  }

  return (
    <section className="rounded-lg border border-black/10 p-4 dark:border-white/10">
      <h3 className="text-sm font-semibold">{t.notifications.sectionTitle}</h3>
      <p className="mt-2 text-xs text-black/60 dark:text-white/60">
        {t.notifications.sectionIntro}
      </p>
      <button
        type="button"
        onClick={() => void requestAndSendTest()}
        className="mt-4 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background"
      >
        {t.notifications.sendTest}
      </button>
      {msg ? (
        <p className="mt-3 text-xs text-black/70 dark:text-white/70">{msg}</p>
      ) : null}
    </section>
  );
}
