"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { CalendarCheck, Clock, MapPin, Phone, Sparkles } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { services } from "@/data/services";

interface BookContentProps {
  preselectedService?: string;
}

const BOOKING_PROVIDER = process.env.NEXT_PUBLIC_BOOKING_EMBED_URL ?? "";
// Example values:
//   Jane:    https://apexrehab.janeapp.com/embed
//   Cliniko: https://apex-rehab.cliniko.com/bookings?embedded=true

export default function BookContent({ preselectedService }: BookContentProps) {
  const preselected = useMemo(
    () => services.find((s) => s.slug === preselectedService),
    [preselectedService],
  );

  const [iframeReady, setIframeReady] = useState(false);

  // Wait one tick before mounting the iframe so we don't flash the loading state.
  useEffect(() => {
    const t = setTimeout(() => setIframeReady(true), 50);
    return () => clearTimeout(t);
  }, []);

  const embedUrl = BOOKING_PROVIDER
    ? `${BOOKING_PROVIDER}${BOOKING_PROVIDER.includes("?") ? "&" : "?"}service=${encodeURIComponent(preselectedService ?? "")}`
    : null;

  return (
    <>
      <PageHeader
        title="Book an Appointment"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Book" }]}
      />

      {preselected && (
        <section className="bg-apex-amber/15 border-y border-apex-amber/30">
          <div className="container py-4 flex flex-wrap items-center gap-3 text-sm">
            <Sparkles className="w-4 h-4 text-apex-amber-foreground" />
            <span className="text-foreground">
              Pre-selected service: <strong>{preselected.title}</strong>
            </span>
            <span className="text-muted-foreground">— it will be auto-selected in the booking form below.</span>
          </div>
        </section>
      )}

      <section className="py-16">
        <div className="container">
          <div className="grid lg:grid-cols-3 gap-10">
            <div className="lg:col-span-2 order-2 lg:order-1">
              <div className="bg-card border border-border rounded-2xl overflow-hidden">
                {iframeReady && embedUrl ? (
                  <iframe
                    src={embedUrl}
                    title="Apex Rehab booking widget"
                    className="w-full h-[820px] border-0"
                    allow="payment"
                  />
                ) : (
                  <div className="p-10 md:p-14 text-center">
                    <CalendarCheck className="w-12 h-12 text-primary mx-auto mb-4" />
                    <h2 className="font-heading font-bold text-2xl text-foreground mb-3">
                      Booking widget setup pending
                    </h2>
                    <p className="text-muted-foreground leading-relaxed max-w-xl mx-auto mb-6">
                      We're switching to a Jane App / Cliniko embedded booking experience. Until that's wired up, please use one of the routes below — we'll confirm your appointment within 1 business day, often the same day.
                    </p>
                    <div className="flex flex-wrap justify-center gap-3 mb-8">
                      <a
                        href="tel:6472597137"
                        className="inline-flex items-center gap-2 bg-apex-amber text-apex-amber-foreground font-semibold rounded-full px-6 py-3 hover:bg-apex-amber/90 transition-colors"
                      >
                        <Phone className="w-4 h-4" /> Call 647-259-7137
                      </a>
                      <Link
                        href="/book-appointment"
                        className="inline-flex items-center gap-2 border border-border bg-background font-semibold rounded-full px-6 py-3 hover:bg-secondary transition-colors"
                      >
                        Use the request form
                      </Link>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      <strong>Developer note:</strong> set <code className="bg-secondary px-1.5 py-0.5 rounded">NEXT_PUBLIC_BOOKING_EMBED_URL</code> in your environment to a Jane or Cliniko embed URL to activate this widget.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <aside className="space-y-4 order-1 lg:order-2">
              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">Hours</h3>
                <div className="flex items-start gap-3 text-muted-foreground text-sm">
                  <Clock className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <div>
                    Mon–Fri: 11AM – 7PM<br />Sat: 10AM – 2PM<br />Sun: Closed
                  </div>
                </div>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">Location</h3>
                <div className="flex items-start gap-3 text-muted-foreground text-sm mb-4">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <div>
                    Mississauga (primary)<br />Unit 3A, 1200 Derry Rd East<br />Mississauga, ON L5T 0B3
                  </div>
                </div>
                <div className="flex items-start gap-3 text-muted-foreground text-sm">
                  <MapPin className="w-4 h-4 text-primary shrink-0 mt-1" />
                  <div>
                    Brampton (secondary)<br />Address forthcoming
                  </div>
                </div>
              </div>

              <div className="bg-apex-navy text-white rounded-2xl p-6">
                <h3 className="font-heading font-semibold text-lg mb-3">Insurance &amp; billing</h3>
                <p className="text-white/75 text-sm leading-relaxed mb-3">
                  Direct billing for most major Canadian extended health plans. WSIB and MVA invoiced directly with your claim number.
                </p>
                <Link href="/contact?topic=insurance" className="text-apex-amber text-sm font-medium hover:underline">
                  Check insurance coverage →
                </Link>
              </div>

              <div className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-heading font-semibold text-lg text-foreground mb-3">B2B referrals</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-3">
                  Case manager, lawyer, IME, or employer? Use the dedicated referrer portal for direct billing and faster intake.
                </p>
                <Link href="/referrers" className="text-primary text-sm font-medium hover:underline">
                  Open the For Referrers portal →
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
