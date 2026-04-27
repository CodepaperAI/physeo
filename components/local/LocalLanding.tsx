import Link from "next/link";
import { ArrowRight, Car, Check, Clock, MapPin, Phone, Star } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { Button } from "@/components/ui/button";

export interface LocalLandingProps {
  city: "Mississauga" | "Brampton";
  service: string; // e.g. "Physiotherapy", "FCE", "WSIB Rehabilitation"
  serviceSlug: string;
  h1: string;
  intro: string; // the inverted-pyramid 2-sentence answer
  bodyParagraphs: string[];
  whyApex: { title: string; body: string }[];
  conditions: string[];
  nearbyLandmarks: string[];
  parkingNotes: string;
  directions: string;
  mapEmbedQuery: string; // Google Maps embed search query
  /** Other local-SEO pages to cross-link from this one */
  related: { title: string; href: string }[];
}

export function LocalLanding(props: LocalLandingProps) {
  return (
    <>
      <PageHeader
        title={props.h1}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: `${props.service} ${props.city}` },
        ]}
      />

      {/* QUICK-ANSWER BLOCK — inverted pyramid for AI search engines */}
      <section className="py-12 bg-secondary/40">
        <div className="container max-w-3xl">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8">
            <span className="text-primary text-xs uppercase tracking-widest font-semibold mb-3 block">
              Quick Answer
            </span>
            <p className="text-foreground text-lg leading-relaxed font-medium">{props.intro}</p>
          </div>
        </div>
      </section>

      {/* MAIN BODY */}
      <section className="py-16">
        <div className="container max-w-3xl">
          <div className="prose prose-lg max-w-none text-muted-foreground">
            {props.bodyParagraphs.map((p, i) => (
              <p key={i} className="leading-relaxed mb-6">
                {p}
              </p>
            ))}
          </div>
        </div>
      </section>

      {/* WHY APEX — three pillar cards */}
      <section className="py-12 section-alt">
        <div className="container">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">
              Why Apex Rehab
            </span>
            <h2 className="font-heading font-bold text-3xl text-foreground mt-3">
              What sets us apart in <span className="text-primary">{props.city}</span>
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {props.whyApex.map((p) => (
              <div key={p.title} className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-heading font-semibold text-lg text-foreground mb-2">{p.title}</h3>
                <p className="text-muted-foreground leading-relaxed text-sm">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONDITIONS WE TREAT */}
      <section className="py-16">
        <div className="container max-w-3xl">
          <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-6">
            Conditions we treat at our {props.city} clinic
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {props.conditions.map((c) => (
              <div key={c} className="flex items-start gap-2 text-muted-foreground">
                <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>{c}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION + MAP */}
      <section className="py-16 bg-apex-navy text-white">
        <div className="container">
          <div className="grid lg:grid-cols-2 gap-10 items-start">
            <div>
              <span className="text-apex-amber text-sm uppercase tracking-widest font-semibold">
                Find Us in {props.city}
              </span>
              <h2 className="font-heading font-bold text-3xl text-white mt-3 mb-6">
                Easy access from across {props.city} & the GTA
              </h2>
              <p className="text-white/75 leading-relaxed mb-6">{props.directions}</p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-3">
                  <Car className="w-5 h-5 text-apex-amber shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Parking</p>
                    <p className="text-white/70 text-sm leading-relaxed">{props.parkingNotes}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-apex-amber shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Nearby landmarks</p>
                    <p className="text-white/70 text-sm leading-relaxed">
                      {props.nearbyLandmarks.join(" · ")}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="w-5 h-5 text-apex-amber shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Hours</p>
                    <p className="text-white/70 text-sm leading-relaxed">
                      Mon–Fri: 11AM–7PM · Sat: 10AM–2PM · Sun: Closed
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-apex-amber shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-white">Call us</p>
                    <a
                      href="tel:6472597137"
                      className="text-apex-amber hover:underline text-sm font-medium"
                    >
                      647-259-7137
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button asChild size="lg" variant="cta" className="rounded-full px-8">
                  <Link href="/book-appointment">Book Appointment <ArrowRight className="w-4 h-4 ml-1" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full px-8 font-semibold bg-white/10 border-white/30 text-white hover:bg-white hover:text-apex-navy">
                  <Link href={`/services/${props.serviceSlug}`}>Service Details</Link>
                </Button>
              </div>
            </div>

            <div className="rounded-2xl overflow-hidden border border-white/10 bg-white/5 aspect-[4/3] relative">
              <iframe
                title={`Map of Apex Rehab ${props.city}`}
                src={`https://www.google.com/maps?q=${encodeURIComponent(props.mapEmbedQuery)}&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0"
              />
            </div>
          </div>
        </div>
      </section>

      {/* TRUST + RATING ROW */}
      <section className="py-12">
        <div className="container max-w-3xl text-center">
          <div className="flex items-center justify-center gap-2 mb-3">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="w-5 h-5 fill-apex-amber text-apex-amber" />
            ))}
            <span className="text-foreground font-semibold ml-1">4.9</span>
            <span className="text-muted-foreground text-sm">on Google · 127 reviews</span>
          </div>
          <p className="text-muted-foreground italic">
            "Trusted by patients, employers, WSIB case managers, and personal injury counsel across Mississauga, Brampton, and the GTA."
          </p>
        </div>
      </section>

      {/* RELATED LOCAL PAGES */}
      {props.related.length > 0 && (
        <section className="py-12 section-alt">
          <div className="container max-w-4xl">
            <h2 className="font-heading font-bold text-2xl text-foreground mb-6 text-center">
              Other local services
            </h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {props.related.map((r) => (
                <Link
                  key={r.href}
                  href={r.href}
                  className="group bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-colors"
                >
                  <h3 className="font-heading font-semibold text-foreground group-hover:text-primary transition-colors mb-1">
                    {r.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-primary text-sm group-hover:gap-2 transition-all">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
