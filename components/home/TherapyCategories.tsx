import Link from "next/link";
import { services } from "@/data/services";

const TherapyCard = ({ slug, image, title, shortDesc }: { slug: string; image: string; title: string; shortDesc: string }) => (
  <Link href={`/services/${slug}`} className="shrink-0 w-72 group cursor-pointer">
    <div className="relative rounded-2xl overflow-hidden h-80">
      <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
      <div className="absolute inset-0 bg-gradient-to-t from-apex-dark/95 via-apex-dark/40 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <h3 className="font-heading font-semibold text-lg text-white">{title}</h3>
        <p className="text-white/70 text-sm">{shortDesc.slice(0, 60)}…</p>
      </div>
    </div>
  </Link>
);

const TherapyCategories = () => (
  <section className="py-20 section-alt overflow-hidden">
    <div className="container mb-10">
      <span className="text-primary text-sm uppercase tracking-widest font-medium">Our Specialties</span>
      <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3">
        Therapy <span className="text-primary">Categories</span>
      </h2>
    </div>

    <div className="group/carousel">
      <div className="flex gap-6 w-max animate-therapy-scroll group-hover/carousel:[animation-play-state:paused] touch-pan-x">
        {[...services, ...services].map((s, i) => (
          <TherapyCard key={`${s.slug}-${i}`} slug={s.slug} image={s.image} title={s.title} shortDesc={s.shortDesc} />
        ))}
      </div>
    </div>
  </section>
);

export default TherapyCategories;
