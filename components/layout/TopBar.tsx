import { MapPin, Clock, CheckCircle, Phone } from "lucide-react";

const TopBar = () => (
  <div className="bg-apex-navy border-b border-border">
    <div className="container py-2.5 text-sm text-white/90">
      <div className="flex items-center justify-center gap-4 md:gap-8 flex-wrap">
        <span className="flex items-center gap-2">
          <MapPin className="w-4 h-4 text-apex-amber" />
          Mississauga · Brampton, Ontario
        </span>
        <span className="hidden sm:inline text-white/40">|</span>
        <span className="flex items-center gap-2">
          <Phone className="w-4 h-4 text-apex-amber" />
          <a href="tel:6472597137" className="hover:text-apex-amber transition-colors">647-259-7137</a>
        </span>
        <span className="hidden sm:inline text-white/40">|</span>
        <span className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-apex-amber" />
          Mon-Fri 11AM-7PM | Sat 10AM-2PM
        </span>
        <span className="hidden sm:inline text-white/40">|</span>
        <span className="flex items-center gap-2">
          <CheckCircle className="w-4 h-4 text-apex-amber" />
          Direct Insurance Billing
        </span>
      </div>
    </div>
  </div>
);

export default TopBar;
