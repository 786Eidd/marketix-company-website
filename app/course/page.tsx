import type { Metadata } from "next";
import Course from "./course";

export const metadata: Metadata = {
  title: "Courses",
  description:
    "Enroll in professional web development, SEO, and digital marketing courses by Marketix International in Gilgit, Pakistan. Learn practical, industry-ready skills from real experts.",
  keywords: [
    "web development course Pakistan",
    "digital marketing course Gilgit",
    "SEO course Pakistan",
    "learn Next.js Pakistan",
    "React course Gilgit-Baltistan",
    "online IT courses Pakistan",
    "freelancing course Pakistan",
    "graphic design course Gilgit",
    "social media marketing course Pakistan",
    "best IT courses Gilgit",
    "professional training Pakistan",
    "earn online Pakistan course",
  ],
  alternates: { canonical: "/courses" },
  openGraph: {
    title: "Digital Skills Courses | Marketix International",
    description:
      "Learn web development, SEO, and digital marketing with expert-led courses from Marketix International in Gilgit, Pakistan.",
    url: "/courses",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Courses | Marketix International",
    description:
      "Practical web development, SEO, and digital marketing courses from Marketix International, Gilgit, Pakistan.",
  },
};

export default function Page() {
  return (
    <div>
      <Course />
    </div>
  );
}