import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import {
  FaBullhorn, FaChartLine, FaEnvelope, FaHashtag,
  FaAd, FaChartBar, FaUsers, FaMagnet, FaRegLightbulb,
} from "react-icons/fa";

const data: ServicePageData = {
  slug: "digital-marketing",
  icon: <FaBullhorn />,
  category: "Marketing",
  title: "Digital Marketing",
  tagline: "That Actually Converts",
  heroDesc:
    "We build data-driven marketing campaigns that put your brand in front of the right people at the right time — turning clicks into customers and followers into loyal fans.",
  overview:
    "Digital marketing is the engine of modern business growth. We combine creativity with analytics to craft strategies that span social media, paid advertising, email, and content — all working together to grow your brand, increase traffic, and drive revenue. Whether you're a startup looking for your first 1,000 customers or an established brand scaling to new markets, our team delivers results that matter.",
  benefits: [
    "Measurable ROI on every campaign with detailed reporting",
    "Multi-channel strategy covering social, search, and email",
    "Audience targeting that reaches your ideal customers",
    "Continuous optimization for better performance over time",
    "Brand awareness that compounds month over month",
    "Dedicated account manager for transparent communication",
  ],
  features: [
    { icon: <FaHashtag size={16} />, title: "Social Media Management", desc: "Daily content creation, scheduling, community engagement, and growth strategy across all major platforms." },
    { icon: <FaAd size={16} />, title: "PPC Advertising", desc: "Google Ads, Meta Ads, and LinkedIn campaigns built for maximum ROI with precise audience targeting." },
    { icon: <FaEnvelope size={16} />, title: "Email Marketing", desc: "Automated drip sequences, newsletters, and promotional campaigns that nurture leads and drive sales." },
    { icon: <FaChartLine size={16} />, title: "Performance Analytics", desc: "Real-time dashboards and monthly reports so you always know exactly what's working and why." },
    { icon: <FaMagnet size={16} />, title: "Lead Generation", desc: "Funnel design and lead magnet creation that attracts qualified prospects to your business 24/7." },
    { icon: <FaUsers size={16} />, title: "Audience Research", desc: "Deep-dive competitor and audience analysis to position your brand where it resonates most." },
  ],
  process: [
    { step: "01", title: "Discovery & Audit", desc: "We analyze your current marketing, competitors, and target audience to understand your unique opportunities." },
    { step: "02", title: "Strategy Blueprint", desc: "We build a custom multi-channel marketing roadmap aligned with your specific business goals and budget." },
    { step: "03", title: "Launch & Execute", desc: "Our team creates content, builds campaigns, and launches across all agreed channels simultaneously." },
    { step: "04", title: "Optimize & Scale", desc: "Weekly performance reviews drive continuous optimization — doubling down on what works and cutting what doesn't." },
  ],
  faqs: [
    { q: "How long before I see results?", a: "Most clients start seeing measurable traction within 30–60 days. SEO and organic strategies typically show compounding results by month 3–4." },
    { q: "What platforms do you manage?", a: "We work across Instagram, Facebook, LinkedIn, TikTok, Google, YouTube, and email platforms like Mailchimp and Klaviyo." },
    { q: "Do I need a big budget for paid ads?", a: "No. We design campaigns that work within your budget. Even $300–500/month in ad spend can generate significant returns with the right strategy." },
    { q: "Will I own the content you create?", a: "Absolutely. All content, creatives, and campaign assets belong to you. We hand over everything at any time." },
  ],
  relatedLinks: [
    { title: "SEO Optimization", href: "/services/seo-optimization" },
    { title: "Content Writing", href: "/services/content-writing" },
    { title: "Graphic Designing", href: "/services/graphic-designing" },
    { title: "GHL / Go High Level", href: "/services/go-high-level" },
  ],
};

export default function DigitalMarketingPage() {
  return <ServicePageTemplate data={data} />;
}