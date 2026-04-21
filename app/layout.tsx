import type { Metadata } from "next";
import { Outfit, DM_Sans } from "next/font/google";
import "./globals.css";
import Providers from "@/components/layout/Providers";
import TopBar from "@/components/layout/TopBar";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const outfit = Outfit({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = "https://apexrehab.ca";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Apex Rehab | Physiotherapy & Rehabilitation Clinic in Mississauga",
    template: "%s | Apex Rehab",
  },
  description:
    "Comprehensive rehabilitation and wellness clinic in Mississauga offering physiotherapy, chiropractic, massage therapy, acupuncture, and specialty programs for corporate health and senior care.",
  icons: {
    icon: "/favicon.ico",
    apple: "/apex-logo.png",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Apex Rehab",
    title: "Apex Rehab | Physiotherapy & Rehabilitation in Mississauga",
    description:
      "Evidence-based physiotherapy, chiropractic care, and rehabilitation services in Mississauga.",
    images: [{ url: "/apex-logo.png", width: 512, height: 512, alt: "Apex Rehab" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Apex Rehab | Physiotherapy & Rehabilitation in Mississauga",
    description:
      "Evidence-based physiotherapy, chiropractic care, and rehabilitation services in Mississauga.",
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
      className={`${outfit.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Providers>
          <TopBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
