import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import {
  FaCode, FaMobileAlt, FaShoppingCart, FaServer,
  FaPlug, FaShieldAlt, FaTachometerAlt, FaGitAlt,
} from "react-icons/fa";

const data: ServicePageData = {
  slug: "web-development",
  icon: <FaCode />,
  category: "Development",
  title: "Web Development",
  tagline: "Fast, Modern & Scalable",
  heroDesc:
    "We engineer high-performance websites and web applications built with the latest technologies — designed to convert visitors, scale with your business, and stand out from the competition.",
  overview:
    "Your website is your most powerful sales tool. We build custom websites and web applications using Next.js, React, and modern backend technologies that are fast, accessible, and built to grow with you. From sleek landing pages to complex SaaS platforms, every line of code is written with performance and conversion in mind. We don't use templates — every project is custom-crafted from scratch.",
  benefits: [
    "Lightning-fast load times with Core Web Vitals optimized",
    "Mobile-first responsive design across all devices",
    "SEO-friendly architecture built in from day one",
    "Secure, scalable infrastructure that handles traffic spikes",
    "Clean, maintainable code you fully own",
    "Post-launch support and ongoing maintenance available",
  ],
  features: [
    { icon: <FaCode size={16} />, title: "Custom Web Apps", desc: "Fully custom React / Next.js applications built to your exact specifications, not constrained by templates." },
    { icon: <FaMobileAlt size={16} />, title: "Responsive Design", desc: "Pixel-perfect layouts that look and perform flawlessly on every screen size from mobile to 4K." },
    { icon: <FaShoppingCart size={16} />, title: "E-Commerce", desc: "Shopify, WooCommerce, or fully custom stores with payment gateways, inventory, and conversion optimization." },
    { icon: <FaServer size={16} />, title: "Backend & APIs", desc: "Robust Node.js / Python backends with RESTful or GraphQL APIs, databases, and cloud deployment." },
    { icon: <FaPlug size={16} />, title: "Third-Party Integrations", desc: "Seamlessly connect your site with CRMs, payment systems, analytics tools, and any third-party API." },
    { icon: <FaTachometerAlt size={16} />, title: "Performance Optimization", desc: "Speed audits, image optimization, caching strategies, and CDN setup for maximum performance." },
  ],
  process: [
    { step: "01", title: "Requirements & Planning", desc: "We map out your goals, user flows, technical requirements, and timeline before writing a single line of code." },
    { step: "02", title: "Design & Prototyping", desc: "We create wireframes and high-fidelity mockups for your approval before development begins." },
    { step: "03", title: "Development & Testing", desc: "Agile development in two-week sprints with continuous testing, QA, and your regular input along the way." },
    { step: "04", title: "Launch & Support", desc: "We handle deployment, DNS, and go-live — then stick around for post-launch support and iterations." },
  ],
  faqs: [
    { q: "How long does a website take to build?", a: "A landing page takes 1–2 weeks. A full business website typically takes 3–6 weeks. Complex web apps are scoped per project." },
    { q: "Do you work with existing websites?", a: "Yes — we do full redesigns, speed optimization, feature additions, and bug fixes on existing codebases." },
    { q: "What tech stack do you use?", a: "We primarily use Next.js, React, Tailwind CSS, Node.js, and PostgreSQL/MongoDB. We adapt to your existing stack if needed." },
    { q: "Will I be able to edit my website after launch?", a: "Yes. We either build a CMS like Sanity or Contentful into your site, or provide training so you can manage content independently." },
  ],
  relatedLinks: [
    { title: "Python Development", href: "/services/python-development" },
    { title: "UI/UX Design", href: "/services/ui-ux-design" },
    { title: "SEO Optimization", href: "/services/seo-optimization" },
    { title: "AI Automation", href: "/services/ai-automation" },
  ],
};

export default function WebDevelopmentPage() {
  return <ServicePageTemplate data={data} />;
}