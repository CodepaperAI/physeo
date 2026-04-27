/**
 * Analytics + heatmap shim.
 *
 * Wraps GA4, Microsoft Clarity, and a simple console fallback behind one
 * `track()` interface so calling code doesn't care which backends are configured.
 *
 * Activate by setting:
 *   NEXT_PUBLIC_GA4_ID                  G-XXXXXXXXXX
 *   NEXT_PUBLIC_MS_CLARITY_PROJECT_ID   <clarity project id>
 */

type EventName =
  | "page_view"
  | "form_submit"
  | "form_start"
  | "booking_click"
  | "phone_click"
  | "whatsapp_click"
  | "vault_demo_cta"
  | "referrer_form_start"
  | "referrer_form_submit"
  | "newsletter_subscribe"
  | "tool_used";

export type AnalyticsEvent = {
  name: EventName;
  /** Free-form key/value parameters. Avoid PHI / PII. */
  params?: Record<string, string | number | boolean | undefined>;
};

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
    clarity?: (...args: unknown[]) => void;
  }
}

export const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID;
export const CLARITY_ID = process.env.NEXT_PUBLIC_MS_CLARITY_PROJECT_ID;

export function track(event: AnalyticsEvent) {
  if (typeof window === "undefined") return;

  // GA4
  if (GA4_ID && typeof window.gtag === "function") {
    window.gtag("event", event.name, event.params ?? {});
  }

  // Microsoft Clarity custom events
  if (CLARITY_ID && typeof window.clarity === "function") {
    window.clarity("event", event.name);
    if (event.params) {
      Object.entries(event.params).forEach(([k, v]) => {
        if (v != null) window.clarity?.("set", k, String(v));
      });
    }
  }

  // Dev fallback — log so you can see the wiring works without keys.
  if (process.env.NODE_ENV !== "production" && !GA4_ID && !CLARITY_ID) {
    console.info("[analytics:dev]", event.name, event.params ?? {});
  }
}

/** Returns true when at least one analytics backend is configured. */
export function analyticsEnabled() {
  return Boolean(GA4_ID || CLARITY_ID);
}
