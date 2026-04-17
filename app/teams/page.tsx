import type { Metadata } from "next";
import Team from "./team";

export const metadata: Metadata = {
  title: "Our Team",
  description:
    "Meet the talented team behind Marketix International — expert web developers, SEO specialists, digital marketers, and designers based in Gilgit, Pakistan, committed to your business success.",
  keywords: [
    "Marketix International team",
    "web developers Gilgit Pakistan",
    "SEO specialists Pakistan",
    "digital marketing experts Pakistan",
    "UI UX designers Pakistan",
    "professional IT team Gilgit",
    "software developers Gilgit-Baltistan",
    "meet our team Pakistan agency",
    "tech team Pakistan",
    "skilled developers Pakistan",
    "Hasnain Khushi"
  ],
  alternates: { canonical: "/team" },
  openGraph: {
    title: "Meet Our Team | Marketix International",
    description:
      "The skilled developers, marketers, and designers powering Marketix International from Gilgit-Baltistan, Pakistan.",
    url: "/team",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Our Team | Marketix International",
    description:
      "Meet the web developers, SEO experts, and digital marketers at Marketix International, Gilgit, Pakistan.",
  },
};

export default function Page() {
  return (
    <div>
      <Team />
    </div>
  );
}