import type { Metadata } from "next";
import { Montserrat, Inter } from "next/font/google";
import "./globals.css";
import Providers from "@/components/layout/Providers";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import WhatsAppButton from "@/components/layout/WhatsAppButton";
import CookieConsent from "@/components/layout/CookieConsent";
import AnalyticsScripts from "@/components/layout/AnalyticsScripts";
import ExitIntentPopup from "@/components/tools/ExitIntentPopup";
import SchemaScript from "@/components/seo/SchemaScript";
import {
  organizationSchema,
  localBusinessSchema,
  webSiteSchema,
  LOCATIONS,
} from "@/lib/schema";

const montserrat = Montserrat({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://apexrehab.ca";
const tagline = "Assess. Restore. Optimize. — Ontario's Biometric Rehabilitation Hub";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `Apex Rehab | ${tagline}`,
    template: "%s | Apex Rehab",
  },
  description:
    "Apex Rehab — Mississauga & Brampton biometric rehabilitation hub. Physiotherapy, chiropractic, FCE, FMC, WSIB & MVA rehab, and the Apex Vault Biometric Passport.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apex-logo.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Apex Rehab",
    title: `Apex Rehab | ${tagline}`,
    description:
      "Ontario's biometric rehabilitation hub. Physiotherapy, FCE, FMC, and the Apex Vault Biometric Passport — Mississauga & Brampton.",
    images: [{ url: "/apex-logo.png", width: 512, height: 512, alt: "Apex Rehab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Apex Rehab | ${tagline}`,
    description:
      "Ontario's biometric rehabilitation hub. Physiotherapy, FCE, FMC, and the Apex Vault Biometric Passport — Mississauga & Brampton.",
    images: ["/apex-logo.png"],
  },
  alternates: { canonical: "/" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <SchemaScript
          schemas={[
            organizationSchema(),
            webSiteSchema(),
            ...LOCATIONS.map((loc) => localBusinessSchema(loc)),
          ]}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[60] focus:bg-apex-amber focus:text-apex-amber-foreground focus:px-4 focus:py-2 focus:rounded-full focus:font-semibold"
        >
          Skip to main content
        </a>
        <AnalyticsScripts />
        <Providers>
          <TopBar />
          <Navbar />
          <main id="main" className="flex-1">
            {children}
          </main>
          <Footer />
        </Providers>
        <WhatsAppButton />
        <CookieConsent />
        <ExitIntentPopup />
      </body>
    </html>
  );
}
