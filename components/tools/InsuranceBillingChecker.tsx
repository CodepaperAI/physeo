"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Check, Phone, Shield } from "lucide-react";
import { Button } from "@/components/ui/button";
import { track } from "@/lib/analytics";

type Coverage = "physio" | "chiro" | "rmt" | "acu" | "naturo" | "ortho" | "psych";

interface Insurer {
  id: string;
  name: string;
  directBilling: boolean;
  covered: Coverage[];
  notes?: string;
}

const COVERAGE_LABELS: Record<Coverage, string> = {
  physio: "Physiotherapy",
  chiro: "Chiropractic",
  rmt: "Massage Therapy (RMT)",
  acu: "Acupuncture",
  naturo: "Naturopathic Medicine",
  ortho: "Orthotics & Chiropody",
  psych: "Psychology / Counselling",
};

// Common Canadian extended health plans. Coverage varies by employer plan, so
// the tool returns "typical" rather than guaranteed coverage.
const INSURERS: Insurer[] = [
  { id: "sun-life", name: "Sun Life", directBilling: true, covered: ["physio", "chiro", "rmt", "acu", "naturo"] },
  { id: "manulife", name: "Manulife", directBilling: true, covered: ["physio", "chiro", "rmt", "acu", "naturo"] },
  { id: "canada-life", name: "Canada Life (formerly Great-West Life)", directBilling: true, covered: ["physio", "chiro", "rmt", "acu", "naturo", "ortho"] },
  { id: "greenshield", name: "GreenShield Canada", directBilling: true, covered: ["physio", "chiro", "rmt", "acu"] },
  { id: "blue-cross", name: "Blue Cross", directBilling: true, covered: ["physio", "chiro", "rmt"] },
  { id: "desjardins", name: "Desjardins Insurance", directBilling: true, covered: ["physio", "chiro", "rmt", "acu"] },
  { id: "beneva", name: "Beneva (formerly SSQ / La Capitale)", directBilling: false, covered: ["physio", "chiro", "rmt"], notes: "Submit receipts for reimbursement; we provide claim-ready invoices." },
  { id: "industrial-alliance", name: "iA Financial Group", directBilling: true, covered: ["physio", "chiro", "rmt"] },
  { id: "cowan", name: "Cowan Insurance", directBilling: false, covered: ["physio", "chiro", "rmt"] },
  { id: "wsib", name: "WSIB (workplace injury)", directBilling: true, covered: ["physio", "chiro"], notes: "Direct billing with claim number and case manager contact." },
  { id: "mva", name: "Motor Vehicle Accident insurer (any Ontario)", directBilling: true, covered: ["physio", "chiro", "rmt", "acu", "psych"], notes: "Direct billing under OCF-18 once treatment plan is approved." },
  { id: "veterans", name: "Veterans Affairs Canada (Medavie)", directBilling: true, covered: ["physio", "chiro", "rmt"] },
];

interface Props {
  source?: string; // e.g. "apex-vault", "/services" — used for analytics
}

export default function InsuranceBillingChecker({ source = "general" }: Props) {
  const [selected, setSelected] = useState<string>("");

  const insurer = useMemo(() => INSURERS.find((i) => i.id === selected), [selected]);

  return (
    <section className="bg-card border border-border rounded-2xl p-6 md:p-8">
      <div className="flex items-start gap-3 mb-5">
        <Shield className="w-6 h-6 text-primary shrink-0 mt-0.5" />
        <div>
          <h3 className="font-heading font-semibold text-xl text-foreground">Insurance billing checker</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Pick your insurer to see what's typically covered and whether we can direct-bill.
          </p>
        </div>
      </div>

      <label className="block text-sm font-medium text-foreground mb-2" htmlFor="insurer-select">
        Your insurer
      </label>
      <select
        id="insurer-select"
        value={selected}
        onChange={(e) => {
          setSelected(e.target.value);
          if (e.target.value) {
            track({ name: "tool_used", params: { tool: "insurance-checker", insurer: e.target.value, source } });
          }
        }}
        className="w-full h-11 rounded-xl bg-secondary border border-input px-3 text-sm"
      >
        <option value="">Select your insurer</option>
        {INSURERS.map((i) => (
          <option key={i.id} value={i.id}>
            {i.name}
          </option>
        ))}
      </select>

      {insurer && (
        <div className="mt-6 grid sm:grid-cols-2 gap-4">
          <div className="bg-secondary/40 rounded-xl p-4">
            <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">
              Direct billing
            </p>
            <p className="text-foreground font-medium">
              {insurer.directBilling ? "Yes — we bill them directly" : "No — pay at visit, submit receipt for reimbursement"}
            </p>
            {insurer.notes && (
              <p className="text-xs text-muted-foreground mt-2 leading-relaxed">{insurer.notes}</p>
            )}
          </div>
          <div className="bg-secondary/40 rounded-xl p-4">
            <p className="text-xs uppercase tracking-widest text-primary font-semibold mb-2">
              Typically covered
            </p>
            <ul className="space-y-1">
              {insurer.covered.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm text-foreground">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  {COVERAGE_LABELS[c]}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {insurer && (
        <div className="mt-6 bg-yellow-50 dark:bg-yellow-950/20 border border-yellow-300/50 dark:border-yellow-700/30 rounded-xl p-4">
          <p className="text-foreground text-sm leading-relaxed">
            <strong>Heads up:</strong> coverage limits, percentage paid, and required referrals vary by your specific employer plan. The amounts above are typical defaults — please confirm specifics with your benefits administrator. We can also confirm coverage for you when you book.
          </p>
        </div>
      )}

      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild variant="cta" className="rounded-full px-6">
          <Link href="/book">Book Appointment</Link>
        </Button>
        <a
          href="tel:6472597137"
          className="inline-flex items-center gap-2 border border-border bg-background font-semibold rounded-full px-6 py-2.5 hover:bg-secondary transition-colors text-sm"
        >
          <Phone className="w-4 h-4" /> Call 647-259-7137
        </a>
      </div>

      <p className="mt-4 text-xs text-muted-foreground">
        WSIB &amp; MVA: dedicated direct-billing pathways. See the{" "}
        <Link href="/referrers" className="text-primary hover:underline">
          For Referrers
        </Link>{" "}
        portal for case managers and insurers.
      </p>
    </section>
  );
}
