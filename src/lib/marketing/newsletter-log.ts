/** Internal newsletter lifecycle logging (not shown to users). */
export function logNewsletterLifecycle(
  event: "welcome" | "unsubscribed",
  email: string,
  meta?: Record<string, unknown>,
): void {
  console.info(
    "[newsletter]",
    JSON.stringify({ event, email, ...(meta ?? {}) }),
  );
}
