"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Cookie, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const COOKIE_KEY = "apex-cookie-consent";

type Consent = "granted" | "denied" | "unknown";

/**
 * PIPEDA-friendly cookie consent banner.
 *
 * - First-time visitors see the banner; their answer persists in localStorage.
 * - Choosing "Accept" dispatches an `apex:consent` event with `granted: true`,
 *   which AnalyticsScripts listens for to upgrade GA4 consent mode.
 * - Choosing "Decline" leaves analytics in denied state — site still works.
 * - Banner is non-blocking (does not gate content), per PIPEDA guidance.
 */
export default function CookieConsent() {
  const [state, setState] = useState<Consent>("unknown");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(COOKIE_KEY) as Consent | null;
      if (stored === "granted" || stored === "denied") {
        setState(stored);
        setOpen(false);
        if (stored === "granted") dispatchConsent(true);
      } else {
        setState("unknown");
        setOpen(true);
      }
    } catch {
      // localStorage unavailable (e.g. privacy mode) — show banner but don't persist.
      setOpen(true);
    }
  }, []);

  function dispatchConsent(granted: boolean) {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new CustomEvent("apex:consent", { detail: { granted } }));
  }

  function record(consent: Consent) {
    setState(consent);
    setOpen(false);
    try {
      window.localStorage.setItem(COOKIE_KEY, consent);
    } catch {
      /* ignore */
    }
    dispatchConsent(consent === "granted");
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-label="Cookie preferences"
      className="fixed inset-x-3 bottom-3 z-50 sm:inset-x-auto sm:right-5 sm:bottom-5 sm:max-w-md bg-card border border-border rounded-2xl shadow-2xl p-5"
    >
      <div className="flex items-start gap-3">
        <Cookie className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div className="flex-1">
          <h3 className="font-heading font-semibold text-foreground mb-1">Cookies on apexrehab.ca</h3>
          <p className="text-sm text-muted-foreground leading-relaxed mb-3">
            We use essential cookies to make the site work, plus optional analytics cookies to understand how visitors use it. You can decline analytics — the site keeps working. Learn more in our{" "}
            <Link href="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="cta"
              className="rounded-full px-4"
              onClick={() => record("granted")}
            >
              Accept analytics
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="rounded-full px-4"
              onClick={() => record("denied")}
            >
              Essential only
            </Button>
          </div>
        </div>
        <button
          aria-label="Close cookie banner"
          onClick={() => record("denied")}
          className="text-muted-foreground hover:text-foreground -m-1 p-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="sr-only">
        Closing this banner without choosing keeps analytics disabled, the same as choosing essential only.
      </p>
      <span className="sr-only">Current state: {state}</span>
    </div>
  );
}
