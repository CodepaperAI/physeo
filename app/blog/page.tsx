import type { Metadata } from "next";
import BlogContent from "./blog-content";

export const metadata: Metadata = {
  title: "Health Blog | Physiotherapy Tips & Rehab Articles",
  description:
    "Read expert articles on physiotherapy, injury recovery, wellness tips, and rehabilitation advice from Apex Rehab's team of healthcare professionals.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  return <BlogContent />;
}
