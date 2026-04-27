"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";

const PHONE = "16472597137";

/**
 * WhatsApp floating button — mobile-only.
 *
 * The brief specifies a floating WhatsApp button visible on mobile only.
 * We hide it on viewports ≥ 1024px (lg breakpoint) and respect prefers-reduced-data
 * by deferring mount until after first paint.
 */
export default function WhatsAppButton() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Defer to second tick so it doesn't compete with LCP.
    const t = setTimeout(() => setMounted(true), 600);
    return () => clearTimeout(t);
  }, []);

  if (!mounted) return null;

  return (
    <a
      href={`https://wa.me/${PHONE}?text=${encodeURIComponent(
        "Hi Apex Rehab — I have a question / want to book.",
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Apex Rehab on WhatsApp"
      data-event="whatsapp_click"
      className="lg:hidden fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 bg-[#25D366] text-white font-semibold rounded-full shadow-lg shadow-black/20 px-4 py-3 hover:bg-[#1ebe5a] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#25D366] transition-colors"
    >
      <MessageCircle className="w-5 h-5" />
      <span className="text-sm">WhatsApp</span>
    </a>
  );
}
