"use client";

import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import { FaBolt, FaFunnelDollar, FaEnvelopeOpenText, FaStar, FaUsers, FaPhoneAlt, FaCog, FaChartBar } from "react-icons/fa";

const data: ServicePageData = {
  slug: "go-high-level",
  icon: <FaBolt />,
  category: "Development",
  title: "GHL / Go High Level",
  tagline: "CRM, Funnels & Automation",
  heroDesc:
    "We set up, customize, and fully manage your Go High Level platform — building powerful CRM systems, high-converting funnels, and automated follow-up sequences that turn leads into loyal clients.",
  overview:
    "Go High Level (GHL) is the most powerful all-in-one marketing platform available — combining CRM, funnel builder, email/SMS automation, reputation management, calendar booking, and more in one place. But its power is only unlocked with expert configuration. Our GHL specialists handle everything from initial sub-account setup and custom funnel design to complex automation workflows and white-label configuration for agencies.",
  benefits: [
    "One platform replacing 10+ tools — reducing software costs",
    "Automated lead nurturing that works 24/7 without your input",
    "Custom funnels built specifically for your offer and audience",
    "Full CRM pipeline visibility from lead to closed deal",
    "Review generation on autopilot boosting your reputation",
    "Agency-ready white-label setup for resellers and consultants",
  ],
  features: [
    { icon: <FaUsers size={16} />, title: "CRM Setup & Configuration", desc: "Full GHL sub-account setup, pipeline design, contact tagging, and custom fields tailored to your business." },
    { icon: <FaFunnelDollar size={16} />, title: "Funnel & Website Building", desc: "High-converting landing pages, opt-in funnels, sales pages, and membership sites built inside GHL." },
    { icon: <FaEnvelopeOpenText size={16} />, title: "Email & SMS Automation", desc: "Multi-step nurture sequences, appointment reminders, re-engagement campaigns, and follow-up workflows." },
    { icon: <FaStar size={16} />, title: "Reputation Management", desc: "Automated review request sequences on Google and Facebook that build your 5-star reputation on autopilot." },
    { icon: <FaPhoneAlt size={16} />, title: "Calendar & Appointment Booking", desc: "GHL calendar integration, booking pages, automated confirmations, and reminder sequences." },
    { icon: <FaChartBar size={16} />, title: "Reporting & Analytics", desc: "Dashboard setup for tracking leads, pipeline value, campaign performance, and revenue attribution." },
  ],
  process: [
    { step: "01", title: "Discovery & Audit", desc: "We review your current tools, workflows, and goals to design a GHL setup that replaces your stack efficiently." },
    { step: "02", title: "Account Build-Out", desc: "We configure your GHL account from the ground up — CRM, funnels, automations, calendars, and integrations." },
    { step: "03", title: "Testing & Go-Live", desc: "Every automation and funnel is thoroughly tested before launch to ensure a seamless experience for your leads." },
    { step: "04", title: "Training & Ongoing Support", desc: "We provide your team with full training and remain available for ongoing optimization, updates, and support." },
  ],
  faqs: [
    { q: "Do I need a GHL account already?", a: "No. We can set up a brand new GHL account for you or work within your existing account — whichever you prefer." },
    { q: "Can GHL replace tools like ClickFunnels, Mailchimp, and Calendly?", a: "Yes. GHL consolidates funnel building, email marketing, SMS, booking, CRM, and reputation management into one platform, reducing your tool costs significantly." },
    { q: "Do you offer white-label GHL setup for agencies?", a: "Absolutely. We specialize in white-label GHL configuration for marketing agencies looking to resell GHL under their own brand." },
    { q: "What integrations does GHL support?", a: "GHL integrates natively with Stripe, Twilio, Mailgun, Google, Facebook, Zapier, and hundreds of other tools via webhooks and API." },
  ],
  relatedLinks: [
    { title: "Digital Marketing", href: "/services/digital-marketing" },
    { title: "AI Automation", href: "/services/ai-automation" },
    { title: "Web Development", href: "/services/web-development" },
    { title: "SEO Optimization", href: "/services/seo-optimization" },
  ],
};

export default function GoHighLevelPage() {
  return <ServicePageTemplate data={data} />;
}