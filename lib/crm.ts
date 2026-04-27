/**
 * CRM submission helper.
 *
 * Routes every form submission through one shared client-side function so
 * each form doesn't have to know whether the backend is GoHighLevel, HubSpot,
 * a webhook, or just dev-mode toast.
 *
 * Behavior:
 *   - If NEXT_PUBLIC_CRM_WEBHOOK_URL is set, POST the payload as JSON to that URL.
 *   - Otherwise simulate success after a short delay (toast handled by caller).
 *
 * Always tags submissions with a `source` and a `segment` so the receiving CRM
 * can route follow-up automation (3-email sequences per segment per the brief).
 */
import { track } from "@/lib/analytics";

export type CrmSegment =
  | "patient"
  | "case_manager"
  | "lawyer"
  | "ime"
  | "employer"
  | "senior_care"
  | "physician"
  | "athlete"
  | "newsletter"
  | "general";

export interface CrmPayload {
  /** Where in the site the form is mounted */
  source: string;
  /** Audience segment for downstream automation */
  segment: CrmSegment;
  /** Form fields (no PHI). */
  fields: Record<string, string | number | boolean | undefined>;
}

const CRM_WEBHOOK_URL = process.env.NEXT_PUBLIC_CRM_WEBHOOK_URL;

export async function submitToCrm(payload: CrmPayload): Promise<{ ok: true } | { ok: false; error: string }> {
  // Always emit an analytics event so we can track form submission rates
  // before the CRM even exists.
  track({
    name: payload.source.startsWith("referrers/") ? "referrer_form_submit" : "form_submit",
    params: { source: payload.source, segment: payload.segment },
  });

  if (!CRM_WEBHOOK_URL) {
    // No backend wired — simulate success.
    await new Promise((r) => setTimeout(r, 600));
    if (process.env.NODE_ENV !== "production") {
      console.info("[crm:dev] payload would be sent:", payload);
    }
    return { ok: true };
  }

  try {
    const res = await fetch(CRM_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...payload,
        receivedAt: new Date().toISOString(),
      }),
      // Don't block UI on a slow CRM
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      return { ok: false, error: `CRM responded ${res.status}` };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Network error",
    };
  }
}

/** True when a real CRM endpoint is wired up. Useful for showing/hiding UI. */
export function crmEnabled() {
  return Boolean(CRM_WEBHOOK_URL);
}
