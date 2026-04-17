import type { Metadata } from "next";
import MainIndex from "@/app/home/index";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Marketix International — a top web development and digital marketing agency in Gilgit, Pakistan. We build high-performance websites, run result-driven SEO campaigns, and help businesses grow online.",
  keywords: [
    "web development company Pakistan",
    "digital marketing agency Gilgit",
    "IT solutions Gilgit-Baltistan",
    "website design Pakistan",
    "SEO services Pakistan",
    "Next.js web development",
    "online marketing Pakistan",
    "best web agency Gilgit",
    "Marketix International",
    "business website Pakistan",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Marketix International | Web Development & Digital Marketing in Pakistan",
    description:
      "Top web development and digital marketing agency in Gilgit, Pakistan. We build websites, run SEO, and help businesses scale online.",
    url: "/",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Marketix International | Web Development & Digital Marketing",
    description:
      "Top web development and digital marketing agency in Gilgit, Pakistan.",
  },
};

export default function Home() {
  return <MainIndex />;
}