import type { Metadata } from "next";
import TestimonialPage from "./testimonialPage";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read real client testimonials for Marketix International. See how our web development, SEO, and digital marketing services have helped businesses achieve measurable results in Pakistan.",
  keywords: [
    "Marketix International reviews",
    "client testimonials Pakistan web agency",
    "web development reviews Pakistan",
    "digital marketing results Pakistan",
    "SEO success stories Pakistan",
    "best web agency reviews Gilgit",
    "trusted IT company Pakistan",
    "Marketix client feedback",
    "web agency testimonials",
    "satisfied clients Pakistan",
  ],
  alternates: { canonical: "/testimonials" },
  openGraph: {
    title: "Client Testimonials | Marketix International",
    description:
      "Real results from real clients. See how Marketix International's web development and digital marketing services drive business growth.",
    url: "/testimonials",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Client Testimonials | Marketix International",
    description:
      "Real client reviews for web development, SEO, and digital marketing by Marketix International.",
  },
};

export default function Page() {
  return (
    <div>
      <TestimonialPage />
    </div>
  );
}