import Link from "next/link";
import { ChevronRight } from "lucide-react";

interface PageHeaderProps {
  title: string;
  breadcrumbs: { label: string; to?: string }[];
}

const PageHeader = ({ title, breadcrumbs }: PageHeaderProps) => (
  <section className="relative py-20 bg-secondary overflow-hidden">
    <div className="absolute inset-0 opacity-10">
      <div className="absolute top-10 right-20 w-64 h-64 rounded-full bg-primary blur-3xl" />
      <div className="absolute bottom-10 left-20 w-48 h-48 rounded-full bg-primary blur-3xl" />
    </div>
    <div className="container relative z-10 text-center">
      <h1 className="font-heading font-bold text-4xl md:text-5xl text-foreground mb-4">{title}</h1>
      <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
        {breadcrumbs.map((crumb, i) => (
          <span key={i} className="flex items-center gap-2">
            {i > 0 && <ChevronRight className="w-3.5 h-3.5" />}
            {crumb.to ? (
              <Link href={crumb.to} className="hover:text-primary transition-colors">
                {crumb.label}
              </Link>
            ) : (
              <span className="text-primary">{crumb.label}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  </section>
);

export default PageHeader;
