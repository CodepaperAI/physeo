"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

const serviceLinks = [
  { label: "Physiotherapy", path: "/services/physiotherapy" },
  { label: "Chiropractic Care", path: "/services/chiropractic-care" },
  { label: "Massage Therapy", path: "/services/massage-therapy" },
  { label: "Acupuncture", path: "/services/acupuncture" },
  { label: "Naturopathic Medicine", path: "/services/naturopathic-medicine" },
  { label: "Chiropody (Foot Care)", path: "/services/chiropody" },
  { label: "MVA Rehabilitation", path: "/services/motor-vehicle-accident-rehabilitation" },
  { label: "Slip & Fall Rehabilitation", path: "/services/slip-and-fall-rehabilitation" },
  { label: "Tele-Rehab Services", path: "/services/tele-rehab-services" },
  { label: "Exopod Services", path: "/services/exopod-services" },
  { label: "WSIB Rehabilitation", path: "/services/wsib-rehabilitation" },
  { label: "Non-RMT Massage", path: "/services/non-rmt-massage" },
  { label: "Personalized Wellness", path: "/services/personalized-wellness" },
  { label: "Osteopathy (Coming Soon)", path: "/services/osteopathy" },
];

const programLinks = [
  { label: "Corporate Health", path: "/corporate-health" },
  { label: "SeniorCare & TeleRehab", path: "/seniorcare-tele-rehab" },
];

const navLinks = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services", dropdown: serviceLinks },
  { label: "Team", path: "/team" },
  { label: "Programs", path: "/corporate-health", dropdown: programLinks },
  { label: "Blog", path: "/blog" },
  { label: "Contact", path: "/contact" },
];

const DropdownMenu = ({
  items,
  onClose,
}: {
  items: { label: string; path: string }[];
  onClose: () => void;
}) => {
  const pathname = usePathname();
  return (
    <div className="absolute top-full left-0 pt-2 w-64 z-50">
      <div className="bg-popover border border-border rounded-xl shadow-lg py-2 max-h-[70vh] overflow-y-auto">
        {items.map((item) => (
          <Link
            key={item.path}
            href={item.path}
            onClick={onClose}
            className={`block px-4 py-2.5 text-sm transition-colors hover:bg-accent hover:text-accent-foreground ${
              pathname === item.path
                ? "text-primary font-medium"
                : "text-popover-foreground"
            }`}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
};

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (label: string) => {
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setActiveDropdown(label);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 300);
  };

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setOpen(false);
    setMobileExpanded(null);
    setActiveDropdown(null);
  }, [pathname]);

  const isActive = (link: typeof navLinks[0]) => {
    if (link.path === "/") return pathname === "/";
    if (link.dropdown) {
      return link.dropdown.some((d) => pathname.startsWith(d.path));
    }
    return pathname.startsWith(link.path);
  };

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-20" ref={dropdownRef}>
        <Link href="/" className="flex items-center gap-2">
          <img
            src="/apex-logo.png"
            alt="Apex Rehab"
            className="h-14 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => (
            <div
              key={link.label}
              className="relative"
              onMouseEnter={() => link.dropdown && handleMouseEnter(link.label)}
              onMouseLeave={() => link.dropdown && handleMouseLeave()}
            >
              {link.dropdown ? (
                <Link
                  href={link.path}
                  className={`flex items-center gap-1 text-sm font-medium transition-colors hover:text-primary ${
                    isActive(link) ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    className={`w-3.5 h-3.5 transition-transform ${
                      activeDropdown === link.label ? "rotate-180" : ""
                    }`}
                  />
                </Link>
              ) : (
                <Link
                  href={link.path}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    isActive(link) ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              )}
              {link.dropdown && activeDropdown === link.label && (
                <DropdownMenu
                  items={link.dropdown}
                  onClose={() => setActiveDropdown(null)}
                />
              )}
            </div>
          ))}
        </div>

        <div className="hidden lg:block">
          <Button asChild className="rounded-full px-6 font-semibold">
            <Link href="/book-appointment">Make Appointment</Link>
          </Button>
        </div>

        <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="lg:hidden bg-background border-t border-border pb-4 max-h-[80vh] overflow-y-auto">
          {navLinks.map((link) => (
            <div key={link.label}>
              {link.dropdown ? (
                <>
                  <button
                    onClick={() =>
                      setMobileExpanded(mobileExpanded === link.label ? null : link.label)
                    }
                    className={`flex items-center justify-between w-full px-6 py-3 text-sm font-medium transition-colors hover:text-primary ${
                      isActive(link) ? "text-primary" : "text-muted-foreground"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${
                        mobileExpanded === link.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {mobileExpanded === link.label && (
                    <div className="bg-secondary">
                      {link.dropdown.map((sub) => (
                        <Link
                          key={sub.path}
                          href={sub.path}
                          className={`block px-10 py-2.5 text-sm transition-colors hover:text-primary ${
                            pathname === sub.path
                              ? "text-primary font-medium"
                              : "text-muted-foreground"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={link.path}
                  className={`block px-6 py-3 text-sm font-medium transition-colors hover:text-primary ${
                    isActive(link) ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              )}
            </div>
          ))}
          <div className="px-6 pt-2">
            <Button asChild className="w-full rounded-full font-semibold">
              <Link href="/book-appointment">Make Appointment</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
