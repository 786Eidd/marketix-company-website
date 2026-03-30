"use client";

import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import { FaRobot, FaBrain, FaComments, FaCog, FaPlug, FaChartLine, FaStream, FaWrench } from "react-icons/fa";

const data: ServicePageData = {
  slug: "ai-automation",
  icon: <FaRobot />,
  category: "Development",
  title: "AI Automation",
  tagline: "Work Smarter, Not Harder",
  heroDesc:
    "We integrate cutting-edge AI and intelligent automation into your business workflows — eliminating repetitive tasks, reducing operational costs, and creating capabilities that give you a genuine competitive edge.",
  overview:
    "Artificial Intelligence is no longer a luxury reserved for tech giants — it is a practical tool that businesses of all sizes can use to save time and scale faster. We design and build custom AI automation solutions: from intelligent chatbots and document processing systems to fully automated marketing workflows and AI-powered analytics. Every solution is built around your specific processes, not generic off-the-shelf software.",
  benefits: [
    "Eliminate hours of manual, repetitive work daily",
    "24/7 automated processes that never need a coffee break",
    "Significant reduction in operational costs over time",
    "Faster response times for customers and internal teams",
    "Scalable automation that grows with your business volume",
    "Data-driven decisions powered by AI-generated insights",
  ],
  features: [
    { icon: <FaComments size={16} />, title: "AI Chatbots", desc: "Intelligent chatbots for customer support, lead qualification, and internal help desks — powered by GPT and LLMs." },
    { icon: <FaCog size={16} />, title: "Workflow Automation", desc: "End-to-end automation of multi-step business processes using tools like Make, Zapier, and custom Python." },
    { icon: <FaBrain size={16} />, title: "AI Integrations", desc: "Connect OpenAI, Claude, Gemini, and other AI models into your existing tools, CRMs, and platforms." },
    { icon: <FaStream size={16} />, title: "Document Processing", desc: "Automated extraction, classification, and processing of PDFs, invoices, contracts, and forms using AI." },
    { icon: <FaChartLine size={16} />, title: "AI Analytics", desc: "Automated reporting pipelines that pull, analyze, and summarize data into clear insights on a schedule." },
    { icon: <FaPlug size={16} />, title: "Process Optimization", desc: "We audit your existing workflows and identify the highest-ROI automation opportunities to tackle first." },
  ],
  process: [
    { step: "01", title: "Process Audit", desc: "We map your current workflows and identify which tasks consume the most time and are best suited for automation." },
    { step: "02", title: "Solution Design", desc: "We architect the automation solution — selecting the right AI models, tools, and integration approach." },
    { step: "03", title: "Build & Integrate", desc: "We build, test, and integrate the automation into your existing tools with minimal disruption to your team." },
    { step: "04", title: "Launch & Iterate", desc: "We monitor performance post-launch, fine-tune the AI models, and continuously expand automation coverage." },
  ],
  faqs: [
    { q: "Do we need technical staff to manage the automations?", a: "No. We build everything to run on autopilot and provide simple dashboards and guides so any team member can monitor and adjust." },
    { q: "What tools do you build automations with?", a: "We use Make (Integromat), Zapier, n8n, custom Python, and direct API integrations with OpenAI, Claude, and other LLMs." },
    { q: "Can AI automation work with our existing software?", a: "Yes. We integrate with virtually any platform that has an API — including CRMs, project tools, email, and spreadsheets." },
    { q: "How do you handle data privacy with AI?", a: "We follow strict data handling protocols and can deploy private AI models to ensure your sensitive data never leaves your environment." },
  ],
  relatedLinks: [
    { title: "Python Development", href: "/services/python-development" },
    { title: "Web Development", href: "/services/web-development" },
    { title: "GHL / Go High Level", href: "/services/go-high-level" },
    { title: "Digital Marketing", href: "/services/digital-marketing" },
  ],
};

export default function AiAutomationPage() {
  return <ServicePageTemplate data={data} />;
}