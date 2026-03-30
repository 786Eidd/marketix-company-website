"use client";

import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import { FaSearch, FaLink, FaFileAlt, FaMapMarkerAlt, FaChartLine, FaBug, FaClipboardList, FaGoogle } from "react-icons/fa";

const data: ServicePageData = {
  slug: "seo-optimization",
  icon: <FaSearch />,
  category: "Marketing",
  title: "SEO Optimization",
  tagline: "Rank Higher, Get Found",
  heroDesc:
    "We use proven, white-hat SEO strategies to push your website to the top of Google — driving organic traffic that converts into real revenue without paying for every click.",
  overview:
    "Search Engine Optimization is the long-term foundation of digital growth. Our SEO service covers everything — from deep technical audits and on-page optimization to authoritative link building and content strategy. We don't chase algorithm shortcuts; we build sustainable rankings that keep growing month after month. Every strategy is backed by data, transparent reporting, and a clear understanding of your business goals.",
  benefits: [
    "Sustainable organic traffic that compounds over time",
    "Reduced dependence on expensive paid advertising",
    "Higher visibility against competitors in your niche",
    "Improved website speed, structure, and user experience",
    "Authoritative backlink profile that builds trust",
    "Monthly ranking reports with full keyword tracking",
  ],
  features: [
    { icon: <FaBug size={16} />, title: "Technical SEO Audit", desc: "Complete crawl of your site to identify and fix indexing issues, broken links, slow pages, and structural problems." },
    { icon: <FaClipboardList size={16} />, title: "Keyword Research", desc: "In-depth research to find high-value, low-competition keywords your ideal customers are actively searching." },
    { icon: <FaFileAlt size={16} />, title: "On-Page Optimization", desc: "Meta tags, headings, content structure, internal linking, and schema markup optimized for maximum relevance." },
    { icon: <FaLink size={16} />, title: "Link Building", desc: "Manual outreach to earn high-authority backlinks from reputable websites in your industry." },
    { icon: <FaMapMarkerAlt size={16} />, title: "Local SEO", desc: "Google Business Profile optimization, local citations, and map pack ranking strategies for local businesses." },
    { icon: <FaChartLine size={16} />, title: "Rank Tracking", desc: "Real-time keyword position monitoring with detailed monthly reports showing your growth trajectory." },
  ],
  process: [
    { step: "01", title: "Site Audit & Analysis", desc: "We run a comprehensive technical and content audit to identify your biggest ranking opportunities and blockers." },
    { step: "02", title: "Keyword & Competitor Research", desc: "We map out the keyword landscape and analyze what your top competitors are doing to outrank them." },
    { step: "03", title: "On-Page & Technical Fixes", desc: "We implement all optimizations directly — or provide a detailed action plan if working with your dev team." },
    { step: "04", title: "Build Authority & Monitor", desc: "Ongoing link building, content publishing, and monthly rank tracking to ensure continuous improvement." },
  ],
  faqs: [
    { q: "How long does SEO take to show results?", a: "You'll typically see noticeable movement within 60–90 days. Significant ranking improvements compound by month 4–6 and beyond." },
    { q: "Is SEO still worth it in 2025?", a: "Absolutely. Organic search still drives over 50% of all website traffic globally — and unlike ads, it keeps working after you stop paying." },
    { q: "Do you do black-hat or risky SEO?", a: "Never. We only use white-hat, Google-compliant strategies. Your rankings are built to last, not to spike and crash." },
    { q: "Can you fix a Google penalty?", a: "Yes. We specialize in penalty recovery — identifying the cause, removing toxic links, and submitting reconsideration requests." },
  ],
  relatedLinks: [
    { title: "Digital Marketing", href: "/services/digital-marketing" },
    { title: "Web Development", href: "/services/web-development" },
    { title: "GHL / Go High Level", href: "/services/go-high-level" },
    { title: "AI Automation", href: "/services/ai-automation" },
  ],
};

export default function SeoOptimizationPage() {
  return <ServicePageTemplate data={data} />;
}