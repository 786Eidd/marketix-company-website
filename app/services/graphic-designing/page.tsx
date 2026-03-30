"use client";

import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import { FaPaintBrush, FaLayerGroup, FaFont, FaImages, FaPrint, FaThLarge, FaPalette, FaRegObjectGroup } from "react-icons/fa";

const data: ServicePageData = {
  slug: "graphic-designing",
  icon: <FaPaintBrush />,
  category: "Creative",
  title: "Graphic Designing",
  tagline: "Visuals That Speak",
  heroDesc:
    "We craft stunning, strategic designs that communicate your message instantly — building a brand identity that makes you recognizable, memorable, and trusted.",
  overview:
    "Great design is not just about aesthetics — it is about communication. Our designers combine creative intuition with strategic thinking to produce visuals that not only look exceptional but also drive results. From your very first logo to a complete brand system, social media assets, and print materials, we ensure every visual touchpoint tells a consistent, powerful story about who you are and what you stand for.",
  benefits: [
    "Consistent brand identity across every platform and medium",
    "Designs built around your target audience and market positioning",
    "Fast delivery with structured feedback rounds",
    "All files delivered in editable formats (AI, PSD, Figma)",
    "Unlimited concepts until you find the perfect direction",
    "Designs that translate beautifully from screen to print",
  ],
  features: [
    { icon: <FaPalette size={16} />, title: "Brand Identity", desc: "Logo design, color palettes, typography systems, and brand guidelines that define who you are visually." },
    { icon: <FaImages size={16} />, title: "Social Media Graphics", desc: "On-brand post templates, story graphics, ad creatives, and thumbnail designs for all platforms." },
    { icon: <FaPrint size={16} />, title: "Print Design", desc: "Business cards, brochures, flyers, banners, and packaging design ready for professional printing." },
    { icon: <FaThLarge size={16} />, title: "UI Mockups", desc: "App screens, website wireframes, and high-fidelity UI mockups that communicate your product vision." },
    { icon: <FaLayerGroup size={16} />, title: "Presentation Design", desc: "Professional pitch decks and company presentations that impress investors, clients, and partners." },
    { icon: <FaFont size={16} />, title: "Typography & Layout", desc: "Editorial layouts, custom typography treatments, and publication design that elevate readability." },
  ],
  process: [
    { step: "01", title: "Discovery & Moodboard", desc: "We start with a detailed brief and create a moodboard to align on style, tone, and direction before designing." },
    { step: "02", title: "Initial Concepts", desc: "We present 2–3 distinct design directions for your review and feedback within the agreed timeline." },
    { step: "03", title: "Refinement", desc: "We refine your chosen direction through structured revision rounds until every detail is exactly right." },
    { step: "04", title: "Final Files", desc: "All finalized assets delivered in every format you need — web-ready, print-ready, and fully editable source files." },
  ],
  faqs: [
    { q: "Do you design logos from scratch?", a: "Yes — every logo we create is 100% original and custom-designed for your brand. No stock vectors, no shortcuts." },
    { q: "What files will I receive?", a: "You will receive all source files (AI, PSD, or Figma), plus export packages in PNG, SVG, PDF, and JPEG as needed." },
    { q: "How many logo concepts do I get?", a: "We present 3 initial concepts. You choose a direction and we refine it through as many revisions as needed." },
    { q: "Can you match an existing brand style?", a: "Absolutely. If you have existing brand assets, we will design in harmony with your established visual identity." },
  ],
  relatedLinks: [
    { title: "Video Editing", href: "/services/video-editing" },
    { title: "Web Development", href: "/services/web-development" },
    { title: "Digital Marketing", href: "/services/digital-marketing" },
    { title: "AI Automation", href: "/services/ai-automation" },
  ],
};

export default function GraphicDesigningPage() {
  return <ServicePageTemplate data={data} />;
}