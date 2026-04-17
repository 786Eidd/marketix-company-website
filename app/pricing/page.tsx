import type { Metadata } from "next";
import PricingPage from "./pricing";

export const metadata: Metadata = {
  title: "Pricing Plans",
  description:
    "View affordable and transparent pricing plans for web development, SEO, and digital marketing services by Marketix International. Flexible packages for startups, SMEs, and growing brands in Pakistan.",
  keywords: [
    "web development pricing Pakistan",
    "affordable SEO packages Pakistan",
    "digital marketing pricing Gilgit",
    "website design cost Pakistan",
    "cheap web development Pakistan",
    "SEO pricing plans Pakistan",
    "e-commerce website cost Pakistan",
    "social media marketing packages Pakistan",
    "IT service pricing Gilgit",
    "best value web agency Pakistan",
    "monthly SEO plan Pakistan",
    "startup web package Pakistan",
  ],
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "Pricing Plans | Marketix International",
    description:
      "Transparent, affordable web development and digital marketing packages for every business stage. Find your plan at Marketix International.",
    url: "/pricing",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Pricing Plans | Marketix International",
    description:
      "Affordable SEO, web development, and digital marketing packages for startups and businesses in Pakistan.",
  },
};

export default function Page() {
  return (
    <div>
      <PricingPage />
    </div>
  );
}