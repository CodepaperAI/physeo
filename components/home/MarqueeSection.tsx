const serviceNames = [
  "Physiotherapy", "Chiropractic Care", "Massage Therapy", "Acupuncture",
  "Naturopathic Medicine", "Chiropody", "MVA Rehab", "Slip & Fall Rehab", "Tele-Rehab",
];

const MarqueeSection = () => (
  <section className="py-6 bg-primary overflow-hidden">
    <div className="flex animate-marquee whitespace-nowrap">
      {[...serviceNames, ...serviceNames].map((t, i) => (
        <span key={i} className="mx-8 font-heading font-bold text-2xl text-primary-foreground/90">
          {t} <span className="text-primary-foreground/30 mx-4">✦</span>
        </span>
      ))}
    </div>
  </section>
);

export default MarqueeSection;
