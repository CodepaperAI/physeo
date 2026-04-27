import Link from "next/link";
import { ArrowRight, Clock, Tag } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import { blogPosts } from "@/data/blog";

export default function BlogContent() {
  const sorted = [...blogPosts].sort((a, b) => (a.datePublished < b.datePublished ? 1 : -1));

  return (
    <>
      <PageHeader
        title="Apex Rehab Blog"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Blog" }]}
      />

      <section className="py-16">
        <div className="container">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <span className="text-primary text-sm uppercase tracking-widest font-medium">
              Long-form Q&amp;A
            </span>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-foreground mt-3 mb-3">
              Articles built to <span className="text-primary">answer</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed">
              Each post opens with a Quick Answer block, then walks through the practical detail patients, case managers, lawyers, and employers actually ask about.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sorted.map((post) => (
              <article
                key={post.slug}
                className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all flex flex-col"
              >
                <Link href={`/blog/${post.slug}`} className="block aspect-[16/9] overflow-hidden">
                  <img
                    src={post.image}
                    alt=""
                    className="w-full h-full object-cover transition-transform duration-[650ms] ease-out group-hover:scale-105"
                  />
                </Link>
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span className="inline-flex items-center gap-1 text-primary font-semibold uppercase tracking-widest">
                      <Tag className="w-3 h-3" /> {post.category}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {post.readingMinutes} min read
                    </span>
                  </div>
                  <h3 className="font-heading font-semibold text-xl text-foreground mb-2 leading-tight">
                    <Link href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                      {post.title}
                    </Link>
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                    {post.dek}
                  </p>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-primary text-sm font-medium group-hover:gap-2 transition-all"
                  >
                    Read article <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
