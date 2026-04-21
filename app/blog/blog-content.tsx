"use client";

import { motion } from "framer-motion";
import PageHeader from "@/components/layout/PageHeader";
import { useMotionPresets } from "@/lib/motion";

const therapyHand = "/assets/therapy-hand.jpg";
const therapyShoulder = "/assets/therapy-shoulder.jpg";
const therapyNeck = "/assets/therapy-neck.jpg";
const recoveryCenter = "/assets/recovery-center.jpg";

const posts = [
  { slug: "benefits-of-physiotherapy", title: "5 Benefits of Regular Physiotherapy", excerpt: "Discover how consistent physiotherapy sessions can transform your health and prevent future injuries.", image: therapyHand, date: "Mar 10, 2026", author: "Dr. James Mitchell" },
  { slug: "shoulder-pain-guide", title: "Understanding Shoulder Pain: A Complete Guide", excerpt: "Learn about the common causes of shoulder pain and the most effective treatment approaches.", image: therapyShoulder, date: "Mar 5, 2026", author: "Dr. Sarah Williams" },
  { slug: "post-surgery-recovery", title: "Post-Surgery Recovery: What to Expect", excerpt: "A comprehensive guide to rehabilitation after surgery, including timelines and tips for faster recovery.", image: recoveryCenter, date: "Feb 28, 2026", author: "Dr. Emily Carter" },
  { slug: "neck-exercises", title: "Top 10 Neck Exercises for Office Workers", excerpt: "Simple yet effective exercises you can do at your desk to prevent neck pain and improve posture.", image: therapyNeck, date: "Feb 20, 2026", author: "Dr. Michael Brown" },
];

export default function BlogContent() {
  const { staggerParent, fadeUp, cardHover } = useMotionPresets();

  return (
    <>
      <PageHeader title="Our Blog" breadcrumbs={[{ label: "Home", to: "/" }, { label: "Blog" }]} />

      <section className="py-20">
        <div className="container">
          <motion.div
            className="grid sm:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto"
            variants={staggerParent}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-80px" }}
          >
            {posts.map((post) => (
              <motion.article
                key={post.slug}
                variants={fadeUp}
                {...cardHover}
                className="group card-gradient-hover bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-[650ms] ease-out group-hover:scale-110" />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
                    <span>{post.date}</span>
                    <span>•</span>
                    <span>{post.author}</span>
                  </div>
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{post.excerpt}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
