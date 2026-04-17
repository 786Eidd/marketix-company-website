import type { Metadata } from "next";
import AboutMain from "./about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Marketix International — a results-driven tech company in Gilgit-Baltistan, Pakistan. We specialize in web development, SEO, and custom digital solutions for startups and growing businesses.",
  keywords: [
    "about Marketix International",
    "tech company Gilgit Pakistan",
    "web development agency Gilgit-Baltistan",
    "digital agency Pakistan",
    "who is Marketix International",
    "IT company Gilgit",
    "Pakistan web agency story",
    "professional web developers Pakistan",
    "digital transformation Pakistan",
    "startup solutions Pakistan",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About Us | Marketix International",
    description:
      "Discover the story, mission, and team behind Marketix International — delivering web development and digital marketing from Gilgit, Pakistan.",
    url: "/about",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Marketix International | Tech Company in Gilgit, Pakistan",
    description:
      "Results-driven tech company in Gilgit-Baltistan, Pakistan. Web development, SEO, and custom digital solutions.",
  },
};

export default function Page() {
  return (
    <div>
      <AboutMain />
    </div>
  );
}