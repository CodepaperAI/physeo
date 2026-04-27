import Link from "next/link";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const Footer = () => (
  <footer className="bg-secondary border-t border-border">
    <div className="container py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        {/* Brand */}
        <div className="order-2 lg:order-1">
          <Link href="/" className="flex items-center gap-2 mb-4">
            <img
              src="/apex-logo.png"
              alt="Apex Rehab"
              className="h-14 w-auto object-contain"
            />
          </Link>
          <p className="text-muted-foreground text-sm leading-relaxed mb-2">
            Assess. Restore. Optimize.
          </p>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Ontario's Biometric Rehabilitation Hub — physiotherapy, functional assessment, and longitudinal health tracking across Mississauga &amp; Brampton.
          </p>
        </div>

        {/* Quick Links */}
        <div className="order-4 lg:order-2">
          <h4 className="font-heading font-semibold text-foreground mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {[
              { label: "Home", to: "/" },
              { label: "About Us", to: "/about" },
              { label: "Our Services", to: "/services" },
              { label: "Apex Vault", to: "/apex-vault" },
              { label: "Programs", to: "/programs" },
              { label: "For Referrers", to: "/referrers" },
              { label: "Our Team", to: "/team" },
              { label: "Blog", to: "/blog" },
              { label: "Contact", to: "/contact" },
              { label: "Book Appointment", to: "/book-appointment" },
            ].map((link) => (
              <li key={link.to}>
                <Link href={link.to} className="hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className="order-5 lg:order-3">
          <h4 className="font-heading font-semibold text-foreground mb-4">Our Services</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            {[
              { label: "Physiotherapy", to: "/services/physiotherapy" },
              { label: "Chiropractic Care", to: "/services/chiropractic-care" },
              { label: "Massage Therapy", to: "/services/massage-therapy" },
              { label: "Acupuncture", to: "/services/acupuncture" },
              { label: "Naturopathic Medicine", to: "/services/naturopathic-medicine" },
              { label: "Chiropody (Foot Care)", to: "/services/chiropody" },
              { label: "MVA Rehabilitation", to: "/services/motor-vehicle-accident-rehabilitation" },
              { label: "Slip & Fall Rehab", to: "/services/slip-and-fall-rehabilitation" },
              { label: "Tele-Rehab Services", to: "/services/tele-rehab-services" },
              { label: "Exopod Therapy", to: "/services/exopod-therapy" },
              { label: "WSIB Rehabilitation", to: "/services/wsib-rehabilitation" },
              { label: "Non-RMT Massage", to: "/services/non-rmt-massage" },
              { label: "Personalized Wellness", to: "/services/personalized-wellness" },
              { label: "Osteopathy (Coming Soon)", to: "/services/osteopathy" },
            ].map((link) => (
              <li key={link.to}>
                <Link href={link.to} className="hover:text-primary transition-colors">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="order-1 lg:order-4">
          <h4 className="font-heading font-semibold text-foreground mb-4">Contact Info</h4>
          <ul className="space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <span>
                <strong className="text-foreground block">Mississauga</strong>
                Unit 3A, 1200 Derry Rd East<br />Mississauga, ON L5T 0B3
              </span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <span>
                <strong className="text-foreground block">Brampton</strong>
                Secondary clinic — address coming soon
              </span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <a href="tel:6472597137" className="hover:text-primary transition-colors">647-259-7137</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <a href="mailto:info@apexrehab.ca" className="hover:text-primary transition-colors">info@apexrehab.ca</a>
            </li>
            <li className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <span>Mon–Fri: 11AM – 7PM<br />Sat: 10AM – 2PM<br />Sun: Closed</span>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div className="order-3 lg:order-5">
          <h4 className="font-heading font-semibold text-foreground mb-4">Newsletter</h4>
          <p className="text-muted-foreground text-sm mb-4">
            Subscribe for wellness tips and clinic updates.
          </p>
          <div className="flex gap-2">
            <Input
              placeholder="Your email"
              className="bg-background rounded-full text-sm"
            />
            <Button size="sm" className="rounded-full px-4 shrink-0">
              Join
            </Button>
          </div>
        </div>
      </div>
    </div>

    <div className="border-t border-border">
      <div className="container py-6 text-sm text-muted-foreground">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-center md:text-left">© 2026 Apex Rehab · apexrehab.ca · All rights reserved.</p>
          <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-5 gap-y-1">
            <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="/accessibility" className="hover:text-primary transition-colors">Accessibility</Link>
          </nav>
        </div>
        <p className="mt-3 text-xs text-muted-foreground/80 leading-relaxed text-center md:text-left">
          PHIPA notice — please do not submit personal health information through any of our website forms. Health information is collected in clinic, by phone, or via secure portal once consent is in place.
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;
