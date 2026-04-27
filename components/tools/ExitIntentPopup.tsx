"use client";

import { useEffect, useRef, useState } from "react";
import { Download, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { submitToCrm } from "@/lib/crm";
import { track } from "@/lib/analytics";

const STORAGE_KEY = "apex-exit-intent-shown";

/**
 * Exit-intent lead-magnet popup.
 *
 * Triggers on:
 *   - desktop: cursor leaves the top of the viewport (intent to leave / switch tab)
 *   - mobile: 30 seconds of inactivity OR back-button swipe attempt (visibilitychange)
 *
 * Suppresses itself for 7 days after dismissal or successful submission.
 *
 * Lead magnet: "Navigating WSIB & MVA Claims in Ontario" PDF — gated behind
 * email capture so we can build the CASL-compliant newsletter list. The CASL
 * opt-in checkbox is explicit and required.
 */
export default function ExitIntentPopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [optIn, setOptIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const triggered = useRef(false);

  useEffect(() => {
    // Suppression check
    try {
      const last = window.localStorage.getItem(STORAGE_KEY);
      if (last && Date.now() - Number(last) < 7 * 24 * 60 * 60 * 1000) return;
    } catch {
      /* ignore */
    }

    function show() {
      if (triggered.current) return;
      triggered.current = true;
      setOpen(true);
      track({ name: "tool_used", params: { tool: "exit-intent", trigger: "shown" } });
    }

    // Desktop trigger — mouse leaves top of viewport
    const onMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) show();
    };

    // Mobile trigger — tab/page becomes hidden (back-swipe, switch app)
    const onVisibility = () => {
      if (document.visibilityState === "hidden" && window.matchMedia("(max-width: 768px)").matches) {
        show();
      }
    };

    // Fallback — show after 60s of dwell time so users who never almost-leave still see it once
    const timer = window.setTimeout(show, 60_000);

    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      window.clearTimeout(timer);
    };
  }, []);

  function dismiss() {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !optIn) {
      toast({ title: "Email + opt-in required", variant: "destructive" });
      return;
    }
    setLoading(true);
    const res = await submitToCrm({
      source: "exit-intent",
      segment: "newsletter",
      fields: { email, optIn: true, leadMagnet: "wsib-mva-guide" },
    });
    setLoading(false);
    if (res.ok) {
      toast({
        title: "Guide on the way",
        description: "Check your inbox in the next minute or two.",
      });
      try {
        window.localStorage.setItem(STORAGE_KEY, String(Date.now()));
      } catch {
        /* ignore */
      }
      setOpen(false);
    } else {
      toast({ title: "Couldn't submit", description: res.error, variant: "destructive" });
    }
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Free guide download"
      className="fixed inset-0 z-50 flex items-center justify-center bg-apex-navy/70 p-4"
      onClick={dismiss}
    >
      <div
        className="relative bg-card border border-border rounded-2xl shadow-2xl max-w-lg w-full p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          aria-label="Close"
          onClick={dismiss}
          className="absolute top-3 right-3 text-muted-foreground hover:text-foreground p-1"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-start gap-3 mb-5">
          <Download className="w-6 h-6 text-primary shrink-0 mt-1" />
          <div>
            <h3 className="font-heading font-bold text-xl text-foreground mb-1">
              Free Guide — Navigating WSIB &amp; MVA Claims in Ontario
            </h3>
            <p className="text-muted-foreground text-sm leading-relaxed">
              A 22-page plain-language walkthrough — what's covered, what's not, how to navigate adjudication, and when an FCE makes the difference. Drop your email and we'll send you a copy.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            type="email"
            required
            placeholder="Your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl bg-secondary"
          />

          <label className="flex items-start gap-2 text-sm text-muted-foreground">
            <input
              type="checkbox"
              checked={optIn}
              onChange={(e) => setOptIn(e.target.checked)}
              required
              className="mt-1 accent-[hsl(var(--primary))]"
            />
            <span>
              I agree to receive Apex Rehab newsletter emails (clinical updates, WSIB &amp; MVA tips). Unsubscribe any time — CASL-compliant.
            </span>
          </label>

          <Button type="submit" variant="cta" className="w-full rounded-full" size="lg" disabled={loading}>
            {loading ? "Sending..." : "Email me the guide"}
          </Button>
          <p className="text-xs text-muted-foreground text-center">
            We never sell your email. See our{" "}
            <a href="/privacy" className="text-primary hover:underline">
              Privacy Policy
            </a>
            .
          </p>
        </form>
      </div>
    </div>
  );
}
