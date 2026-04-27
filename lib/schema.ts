/**
 * Schema.org JSON-LD builders for Apex Rehab.
 *
 * All builders return plain JSON objects ready to be injected into a page via
 * <script type="application/ml+json">. Use the SchemaScript component
 * (components/seo/SchemaScript.tsx) to render them in a server component.
 *
 * Every builder is purpose-built for the Apex Rehab brief — types are narrow
 * enough that TypeScript catches missing fields when a caller forgets one.
 */

export const SITE_URL = "https://apexrehab.ca";
export const SITE_NAME = "Apex Rehab";
export const TAGLINE = "Assess. Restore. Optimize. — Ontario's Biometric Rehabilitation Hub";
export const PHONE = "+1-647-259-7137";
export const EMAIL = "info@apexrehab.ca";
export const LOGO_URL = `${SITE_URL}/apex-logo.png`;

export type ClinicLocation = {
  id: "mississauga" | "brampton";
  name: string;
  street: string;
  city: string;
  region: "ON";
  postalCode: string;
  country: "CA";
  latitude?: number;
  longitude?: number;
};

// TODO: Replace lat/lng with surveyed values once client confirms.
export const LOCATIONS: ClinicLocation[] = [
  {
    id: "mississauga",
    name: "Apex Rehab — Mississauga",
    street: "Unit 3A, 1200 Derry Road East",
    city: "Mississauga",
    region: "ON",
    postalCode: "L5T 0B3",
    country: "CA",
    latitude: 43.6995,
    longitude: -79.6857,
  },
  {
    id: "brampton",
    name: "Apex Rehab — Brampton",
    // TODO: Replace with real Brampton address once client provides it.
    street: "Address forthcoming",
    city: "Brampton",
    region: "ON",
    postalCode: "",
    country: "CA",
  },
];

const OPENING_HOURS = [
  { opens: "11:00", closes: "19:00", days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"] },
  { opens: "10:00", closes: "14:00", days: ["Saturday"] },
];

const SAME_AS = [
  // TODO: replace with real socials once client provides handles
  "https://www.google.com/maps?q=Apex+Rehab+Mississauga",
];

// AggregateRating drawn from the client's brief audit (Google Reviews 4.9 / 127).
const AGGREGATE_RATING = {
  "@type": "AggregateRating" as const,
  ratingValue: "4.9",
  reviewCount: "127",
  bestRating: "5",
  worstRating: "1",
};

function postalAddress(loc: ClinicLocation) {
  return {
    "@type": "PostalAddress",
    streetAddress: loc.street,
    addressLocality: loc.city,
    addressRegion: loc.region,
    postalCode: loc.postalCode,
    addressCountry: loc.country,
  };
}

function geo(loc: ClinicLocation) {
  if (typeof loc.latitude !== "number" || typeof loc.longitude !== "number") return undefined;
  return {
    "@type": "GeoCoordinates",
    latitude: loc.latitude,
    longitude: loc.longitude,
  };
}

function openingHoursSpecification() {
  return OPENING_HOURS.flatMap((slot) =>
    slot.days.map((day) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: day,
      opens: slot.opens,
      closes: slot.closes,
    })),
  );
}

/* ──────────────────────────────────────────────
 * Organization (site-wide)
 * ────────────────────────────────────────────── */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}#organization`,
    name: SITE_NAME,
    legalName: "Apex Rehab",
    url: SITE_URL,
    logo: { "@type": "ImageObject", url: LOGO_URL },
    description: TAGLINE,
    sameAs: SAME_AS,
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: PHONE,
        email: EMAIL,
        contactType: "customer service",
        areaServed: "CA-ON",
        availableLanguage: ["en"],
      },
    ],
  };
}

/* ──────────────────────────────────────────────
 * LocalBusiness + MedicalClinic (per location)
 * ────────────────────────────────────────────── */
export function localBusinessSchema(loc: ClinicLocation, opts?: { includeRating?: boolean }) {
  const includeRating = opts?.includeRating ?? true;
  const id = `${SITE_URL}#location-${loc.id}`;
  return {
    "@context": "https://schema.org",
    "@type": ["MedicalClinic", "LocalBusiness"],
    "@id": id,
    name: loc.name,
    url: `${SITE_URL}`,
    image: LOGO_URL,
    logo: LOGO_URL,
    telephone: PHONE,
    email: EMAIL,
    priceRange: "$$",
    address: postalAddress(loc),
    geo: geo(loc),
    openingHoursSpecification: openingHoursSpecification(),
    parentOrganization: { "@id": `${SITE_URL}#organization` },
    areaServed: [
      { "@type": "City", name: "Mississauga" },
      { "@type": "City", name: "Brampton" },
      { "@type": "AdministrativeArea", name: "Greater Toronto Area" },
    ],
    medicalSpecialty: [
      "Physiotherapy",
      "PhysicalTherapy",
      "Chiropractic",
      "OccupationalTherapy",
      "Rehabilitation",
    ],
    ...(includeRating ? { aggregateRating: AGGREGATE_RATING } : {}),
  };
}

/* ──────────────────────────────────────────────
 * MedicalProcedure (service detail page)
 * ────────────────────────────────────────────── */
type MedicalProcedureInput = {
  name: string;
  slug: string;
  description: string;
  bodyLocation?: string;
  howPerformed: string[];
  preparation?: string;
  followup?: string;
  category?: string;
};

export function medicalProcedureSchema(input: MedicalProcedureInput) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalProcedure",
    name: input.name,
    url: `${SITE_URL}/services/${input.slug}`,
    description: input.description,
    procedureType: input.category ?? "Therapeutic procedure",
    bodyLocation: input.bodyLocation,
    howPerformed: input.howPerformed.join(" "),
    preparation: input.preparation,
    followup: input.followup,
    provider: { "@id": `${SITE_URL}#organization` },
  };
}

/* ──────────────────────────────────────────────
 * FAQPage
 * ────────────────────────────────────────────── */
export function faqPageSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/* ──────────────────────────────────────────────
 * HowTo (assessment journey)
 * ────────────────────────────────────────────── */
export function howToSchema(input: {
  name: string;
  description: string;
  steps: { name: string; text: string }[];
  totalTime?: string; // ISO 8601 duration e.g. "PT45M"
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: input.name,
    description: input.description,
    totalTime: input.totalTime,
    step: input.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

/* ──────────────────────────────────────────────
 * BreadcrumbList
 * ────────────────────────────────────────────── */
export function breadcrumbListSchema(items: { name: string; url?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url ? `${SITE_URL}${item.url}` : undefined,
    })),
  };
}

/* ──────────────────────────────────────────────
 * Product (Apex Vault Passport)
 * ────────────────────────────────────────────── */
export function productSchema(input: {
  name: string;
  description: string;
  url: string;
  image?: string;
  offers: { name: string; price: string; priceCurrency: string; description: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    url: input.url,
    image: input.image ?? LOGO_URL,
    brand: { "@type": "Brand", name: SITE_NAME },
    aggregateRating: AGGREGATE_RATING,
    offers: input.offers.map((o) => ({
      "@type": "Offer",
      name: o.name,
      price: o.price,
      priceCurrency: o.priceCurrency,
      description: o.description,
      availability: "https://schema.org/InStock",
      url: input.url,
    })),
  };
}

/* ──────────────────────────────────────────────
 * Person (team member)
 * ────────────────────────────────────────────── */
export function personSchema(input: {
  name: string;
  slug: string;
  jobTitle: string;
  description: string;
  image?: string;
  worksFor?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": `${SITE_URL}/team/${input.slug}#person`,
    name: input.name,
    jobTitle: input.jobTitle,
    description: input.description,
    image: input.image ? `${SITE_URL}${input.image}` : undefined,
    url: `${SITE_URL}/team/${input.slug}`,
    worksFor: { "@id": `${SITE_URL}#organization` },
  };
}

/* ──────────────────────────────────────────────
 * Article (blog post)
 * ────────────────────────────────────────────── */
export function articleSchema(input: {
  headline: string;
  description: string;
  url: string;
  image?: string;
  datePublished: string; // ISO 8601
  dateModified?: string;
  authorName?: string;
  authorSlug?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.headline,
    description: input.description,
    image: input.image ? `${SITE_URL}${input.image}` : LOGO_URL,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: input.authorName
      ? {
          "@type": "Person",
          name: input.authorName,
          url: input.authorSlug ? `${SITE_URL}/team/${input.authorSlug}` : undefined,
        }
      : { "@id": `${SITE_URL}#organization` },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      logo: { "@type": "ImageObject", url: LOGO_URL },
    },
    mainEntityOfPage: { "@type": "WebPage", "@id": input.url },
  };
}

/* ──────────────────────────────────────────────
 * WebSite (search action — sitewide on home)
 * ────────────────────────────────────────────── */
export function webSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: { "@id": `${SITE_URL}#organization` },
    inLanguage: "en-CA",
  };
}
