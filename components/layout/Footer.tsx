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
          <p className="text-muted-foreground text-sm leading-relaxed">
            Comprehensive rehabilitation and wellness services dedicated to helping you recover,
            restore mobility, and live pain-free.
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
              { label: "Our Team", to: "/team" },
              { label: "Corporate Health", to: "/corporate-health" },
              { label: "SeniorCare & TeleRehab", to: "/seniorcare-tele-rehab" },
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
              { label: "Exopod Services", to: "/services/exopod-services" },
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
              Unit 3A, 1200 Derry Rd East, Mississauga, ON L5T 0B3
            </li>
            <li className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-primary shrink-0" />
              <a href="tel:6472597137" className="hover:text-primary transition-colors">647-259-7137</a>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-primary shrink-0" />
              <a href="mailto:info@apexrehab.com" className="hover:text-primary transition-colors">info@apexrehab.com</a>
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
      <div className="container py-6 text-sm text-muted-foreground text-center sm:text-left">
        <p>© 2026 Apex Rehab. All rights reserved.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
