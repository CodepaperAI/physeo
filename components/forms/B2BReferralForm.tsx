"use client";

import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { toast } from "@/hooks/use-toast";
import { submitToCrm, type CrmSegment } from "@/lib/crm";
import { track } from "@/lib/analytics";
import type { ReferrerRole } from "@/data/referrers";

const ROLE_TO_SEGMENT: Record<ReferrerRole | "", CrmSegment> = {
  "case-manager": "case_manager",
  lawyer: "lawyer",
  ime: "ime",
  employer: "employer",
  "senior-care": "senior_care",
  physician: "physician",
  other: "general",
  "": "general",
};

interface B2BReferralFormProps {
  /** Source tag emitted with submission so CRM / analytics can segment */
  source: string;
  /** Optional pre-selected role (e.g. "lawyer" on the lawyers page) */
  defaultRole?: ReferrerRole;
  /** Optional submit label override */
  submitLabel?: string;
}

export default function B2BReferralForm({
  source,
  defaultRole,
  submitLabel,
}: B2BReferralFormProps) {
  const [form, setForm] = useState({
    name: "",
    organization: "",
    email: "",
    role: defaultRole ?? "",
    referralType: "",
    volume: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.organization || !form.email || !form.role) {
      toast({ title: "Please fill required fields", variant: "destructive" });
      return;
    }
    setLoading(true);
    track({ name: "referrer_form_start", params: { source } });
    const segment = ROLE_TO_SEGMENT[(form.role as ReferrerRole) ?? ""];
    const res = await submitToCrm({
      source,
      segment,
      fields: {
        name: form.name,
        organization: form.organization,
        email: form.email,
        role: form.role,
        referralType: form.referralType,
        volume: form.volume,
        message: form.message,
      },
    });
    setLoading(false);
    if (res.ok) {
      toast({
        title: "Referral enquiry received",
        description: "Our B2B team will reach out within 1 business day.",
      });
      setForm({
        name: "",
        organization: "",
        email: "",
        role: defaultRole ?? "",
        referralType: "",
        volume: "",
        message: "",
      });
    } else {
      toast({
        title: "Couldn't submit",
        description: `${res.error}. Please call 647-259-7137 instead.`,
        variant: "destructive",
      });
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-card border border-border rounded-2xl p-8 space-y-5"
      data-source={source}
    >
      <div className="grid sm:grid-cols-2 gap-4">
        <Input
          placeholder="Your Name *"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="rounded-xl bg-secondary"
        />
        <Input
          placeholder="Organization *"
          value={form.organization}
          onChange={(e) => setForm({ ...form, organization: e.target.value })}
          className="rounded-xl bg-secondary"
        />
      </div>
      <Input
        type="email"
        placeholder="Work Email *"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
        className="rounded-xl bg-secondary"
      />
      <select
        value={form.role}
        onChange={(e) => setForm({ ...form, role: e.target.value })}
        className="w-full h-10 rounded-xl bg-secondary border border-input px-3 text-sm"
      >
        <option value="">Select Role *</option>
        <option value="case-manager">Disability / WSIB Case Manager</option>
        <option value="lawyer">Personal Injury Lawyer</option>
        <option value="ime">IME Scheduling Company</option>
        <option value="employer">Employer / HR</option>
        <option value="senior-care">Senior Care Facility / LTC</option>
        <option value="physician">Referring Physician</option>
        <option value="other">Other</option>
      </select>
      <select
        value={form.referralType}
        onChange={(e) => setForm({ ...form, referralType: e.target.value })}
        className="w-full h-10 rounded-xl bg-secondary border border-input px-3 text-sm"
      >
        <option value="">Referral Type</option>
        <option value="fce">Full FCE</option>
        <option value="fmc">FMC Snapshot</option>
        <option value="rtw">Return to Work (RTW) program</option>
        <option value="rts">Return to Sport (RTS) clearance</option>
        <option value="medico-legal">Medico-Legal Assessment</option>
        <option value="ergonomic">Ergonomic Assessment</option>
        <option value="fall-risk">Fall Risk / Gait Analysis</option>
        <option value="vault-subscription">Annual Vault Subscription</option>
        <option value="demo">Demo / General Enquiry</option>
      </select>
      <Input
        placeholder="Expected Monthly Volume (approx.)"
        value={form.volume}
        onChange={(e) => setForm({ ...form, volume: e.target.value })}
        className="rounded-xl bg-secondary"
      />
      <Textarea
        placeholder="Tell us about the file or your question (do not include personal health information)..."
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
        className="rounded-xl bg-secondary min-h-[100px]"
      />
      <Button
        type="submit"
        variant="cta"
        className="w-full rounded-full"
        size="lg"
        disabled={loading}
      >
        {loading ? "Submitting..." : submitLabel ?? "Submit Referral Enquiry"}
      </Button>
      <p className="text-xs text-muted-foreground text-center">
        PHIPA notice — do not submit personal health information in this form.
      </p>
    </form>
  );
}
