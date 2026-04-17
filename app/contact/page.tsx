import type { Metadata } from "next";
import Contact from "./contact";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Marketix International for web development, SEO, and digital marketing services in Pakistan. Get a free consultation and response within 24 hours.",
  keywords: [
    "contact Marketix International",
    "hire web developer Pakistan",
    "get SEO services Pakistan",
    "digital marketing consultation Pakistan",
    "web agency contact Gilgit",
    "free website consultation Pakistan",
    "IT support Gilgit-Baltistan",
    "request quote web development Pakistan",
    "email Marketix International",
    "web development inquiry Pakistan",
  ],
  alternates: { canonical: "/contact" },
  openGraph: {
    title: "Contact Us | Marketix International",
    description:
      "Reach out to Marketix International for a free consultation on web development, SEO, and digital marketing. We reply within 24 hours.",
    url: "/contact",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Marketix International",
    description:
      "Get a free consultation for web development, SEO, and digital marketing. Based in Gilgit, Pakistan.",
  },
};

export default function Page() {
  return (
    <div>
      <Contact />
    </div>
  );
}