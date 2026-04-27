import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Clock, Tag } from "lucide-react";
import PageHeader from "@/components/layout/PageHeader";
import QuickAnswer from "@/components/content/QuickAnswer";
import SchemaScript from "@/components/seo/SchemaScript";
import { blogPosts, getPostBySlug, getRelatedPosts } from "@/data/blog";
import {
  articleSchema,
  faqPageSchema,
  breadcrumbListSchema,
  SITE_URL,
} from "@/lib/schema";

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Article Not Found" };
  return {
    title: post.title,
    description: post.dek,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      url: `${SITE_URL}/blog/${post.slug}`,
      title: post.title,
      description: post.dek,
      images: [{ url: post.image, width: 1200, height: 630, alt: post.title }],
      publishedTime: post.datePublished,
      modifiedTime: post.dateModified ?? post.datePublished,
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.dek,
      images: [post.image],
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const related = getRelatedPosts(slug, 3);
  const formattedDate = new Date(post.datePublished).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <>
      <SchemaScript
        schemas={[
          articleSchema({
            headline: post.title,
            description: post.dek,
            url: `${SITE_URL}/blog/${post.slug}`,
            image: post.image,
            datePublished: post.datePublished,
            dateModified: post.dateModified,
            authorName: post.authorName,
            authorSlug: post.authorSlug,
          }),
          faqPageSchema(post.faqs),
          breadcrumbListSchema([
            { name: "Home", url: "/" },
            { name: "Blog", url: "/blog" },
            { name: post.title, url: `/blog/${post.slug}` },
          ]),
        ]}
      />

      <PageHeader
        title={post.title}
        breadcrumbs={[
          { label: "Home", to: "/" },
          { label: "Blog", to: "/blog" },
          { label: post.category },
        ]}
      />

      <article className="py-12 md:py-16">
        <div className="container max-w-3xl">
          <header className="mb-8">
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground mb-4">
              <span className="inline-flex items-center gap-1 text-primary font-semibold uppercase tracking-widest text-xs">
                <Tag className="w-3 h-3" /> {post.category}
              </span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {post.readingMinutes} min read
              </span>
              <span>·</span>
              <time dateTime={post.datePublished}>{formattedDate}</time>
              {post.authorName && (
                <>
                  <span>·</span>
                  <span>By {post.authorName}</span>
                </>
              )}
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">{post.dek}</p>
          </header>

          <figure className="rounded-2xl overflow-hidden mb-8 aspect-[16/9] bg-secondary">
            <img src={post.image} alt={post.title} className="w-full h-full object-cover" />
          </figure>

          <QuickAnswer>{post.quickAnswer}</QuickAnswer>

          <div className="prose prose-lg max-w-none">
            {post.sections.map((section) => (
              <section key={section.heading} className="mb-10">
                <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mt-0 mb-4">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p, i) => (
                  <p key={i} className="text-muted-foreground leading-relaxed mb-4">
                    {p}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="list-disc list-outside ml-6 space-y-1 text-muted-foreground">
                    {section.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </section>
            ))}
          </div>

          {/* Inline CTA */}
          <aside className="my-12 bg-apex-navy text-white rounded-2xl p-6 md:p-8">
            <h3 className="font-heading font-bold text-xl md:text-2xl mb-2">
              Need an FCE, FMC, or biometric assessment?
            </h3>
            <p className="text-white/75 text-sm leading-relaxed mb-5">
              Apex Rehab covers Mississauga and Brampton with biometric-grade physiotherapy, defensible medico-legal reports, and the Apex Vault Passport.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/book"
                className="inline-flex items-center gap-2 bg-apex-amber text-apex-amber-foreground font-semibold rounded-full px-6 py-3 hover:bg-apex-amber/90 transition-colors"
              >
                Book Appointment <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/referrers"
                className="inline-flex items-center gap-2 border border-white/30 bg-white/10 text-white font-semibold rounded-full px-6 py-3 hover:bg-white hover:text-apex-navy transition-colors"
              >
                B2B Referrer Portal
              </Link>
            </div>
          </aside>

          {/* FAQ */}
          <section className="mt-12">
            <h2 className="font-heading font-bold text-2xl md:text-3xl text-foreground mb-6">
              Frequently asked questions
            </h2>
            <div className="space-y-3">
              {post.faqs.map((f) => (
                <details
                  key={f.q}
                  className="group bg-card border border-border rounded-2xl p-5 open:shadow-md transition-shadow"
                >
                  <summary className="flex items-center justify-between cursor-pointer list-none">
                    <h3 className="font-heading font-semibold text-foreground pr-4">{f.q}</h3>
                    <span className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center group-open:rotate-45 transition-transform text-primary font-bold">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {/* Related */}
          {post.relatedHrefs.length > 0 && (
            <section className="mt-12">
              <h2 className="font-heading font-bold text-2xl text-foreground mb-4">
                Related on Apex Rehab
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {post.relatedHrefs.map((href) => (
                  <Link
                    key={href}
                    href={href}
                    className="group bg-card border border-border rounded-xl p-4 hover:border-primary/30 transition-colors"
                  >
                    <span className="font-medium text-foreground group-hover:text-primary transition-colors">
                      {href}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
      </article>

      {related.length > 0 && (
        <section className="py-16 section-alt">
          <div className="container max-w-5xl">
            <h2 className="font-heading font-bold text-2xl text-foreground mb-6 text-center">
              More from the blog
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              {related.map((p) => (
                <Link
                  key={p.slug}
                  href={`/blog/${p.slug}`}
                  className="group bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-colors"
                >
                  <div className="aspect-[16/9] overflow-hidden">
                    <img
                      src={p.image}
                      alt=""
                      className="w-full h-full object-cover transition-transform duration-[650ms] ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <span className="text-xs text-primary uppercase tracking-widest font-semibold">
                      {p.category}
                    </span>
                    <h3 className="font-heading font-semibold text-foreground mt-2 mb-1 group-hover:text-primary transition-colors leading-tight">
                      {p.title}
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{p.dek}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
