import type { Metadata } from "next";
import Service from "@/app/services/service";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Marketix International offers professional web development, SEO, digital marketing, e-commerce, AI automation, PPC advertising, and graphic design services — tailored for businesses in Pakistan and beyond.",
  keywords: [
    "web development services Pakistan",
    "SEO services Gilgit Pakistan",
    "digital marketing services Pakistan",
    "e-commerce website Pakistan",
    "React Next.js development Pakistan",
    "PPC advertising Pakistan",
    "social media marketing Pakistan",
    "AI automation services Pakistan",
    "CRM setup Pakistan",
    "graphic design Pakistan",
    "video editing services Pakistan",
    "custom website development Pakistan",
    "conversion rate optimization Pakistan",
  ],
  alternates: { canonical: "/services" },
  openGraph: {
    title: "Our Services | Marketix International",
    description:
      "Web development, SEO, e-commerce, digital marketing, PPC, automation and more — full-service digital agency in Gilgit, Pakistan.",
    url: "/services",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Digital Services | Marketix International",
    description:
      "Full-service digital agency: web dev, SEO, marketing, e-commerce, AI automation — based in Gilgit, Pakistan.",
  },
};

export default function Page() {
  return (
    <div>
      <Service />
    </div>
  );
}