import type { Metadata } from "next";
import { Geist, Geist_Mono, Poppins } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const poppins = Poppins({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-poppins",
});

const BASE_URL = "https://www.marketixinternational.com"; // 🔁 Replace with your real domain

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),

  title: {
    default: "Marketix International | Web Development & Digital Marketing in Gilgit, Pakistan",
    template: "%s | Marketix International",
  },

  description:
    "Marketix International is a leading tech company in Gilgit, Pakistan, offering expert web development, digital marketing, SEO, and IT solutions. We help businesses grow their online presence and generate qualified leads.",

  keywords: [
    "web development Pakistan",
    "digital marketing Gilgit",
    "IT solutions Gilgit-Baltistan",
    "SEO services Pakistan",
    "website design Pakistan",
    "Marketix International",
    "online marketing Pakistan",
    "lead generation Pakistan",
  ],

  authors: [{ name: "Marketix International", url: BASE_URL }],
  creator: "Marketix International",
  publisher: "Marketix International",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  openGraph: {
    type: "website",
    locale: "en_PK",
    url: BASE_URL,
    siteName: "Marketix International",
    title: "Marketix International | Web Development & Digital Marketing in Pakistan",
    description:
      "Professional web development, digital marketing, SEO, and IT solutions from Gilgit, Pakistan. Build your digital presence with Marketix International.",
    images: [
      {
        url: "/og-image.jpg", // 🔁 Add a 1200x630px image to /public
        width: 1200,
        height: 630,
        alt: "Marketix International – Web & Digital Marketing Agency in Pakistan",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "Marketix International | Web Development & Digital Marketing",
    description:
      "Expert web development, SEO, and digital marketing services from Gilgit, Pakistan.",
    images: ["/og-image.jpg"], // 🔁 Same OG image works here
    // creator: "@yourTwitterHandle", // Add if you have one
  },

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },

  verification: {
    // google: "your-google-verification-code", // 🔁 Add from Google Search Console
    // yandex: "your-yandex-code",
  },
};

// JSON-LD Structured Data for Local Business
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Marketix International",
  url: BASE_URL,
  logo: `${BASE_URL}/logo.png`,
  description:
    "Web development, digital marketing, SEO, and IT solutions company based in Gilgit, Pakistan.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Gilgit",
    addressRegion: "Gilgit-Baltistan",
    addressCountry: "PK",
  },
  areaServed: ["Pakistan", "Gilgit-Baltistan"],
  serviceType: [
    "Web Development",
    "Digital Marketing",
    "SEO Services",
    "IT Solutions",
  ],
  sameAs: [
    // "https://www.facebook.com/marketixinternational",  // 🔁 Add your socials
    // "https://www.linkedin.com/company/marketixinternational",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-PK" suppressHydrationWarning>
      <head>
        <Script
          id="json-ld-local-business"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${poppins.variable} antialiased`}
      >
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}