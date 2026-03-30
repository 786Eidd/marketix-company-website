"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import {
  FaBullhorn, FaCode, FaSearch, FaVideo,
  FaPaintBrush, FaPython, FaRobot, FaCalculator, FaBolt,
  FaArrowRight, FaCheckCircle, FaStar,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const services = [
  {
    id: "digital-marketing",
    icon: <FaBullhorn size={26} />,
    title: "Digital Marketing",
    tagline: "Grow your brand online",
    desc: "We craft data-driven marketing campaigns that put your brand in front of the right audience at the right time — driving real, measurable growth.",
    features: ["Social Media Management", "PPC Advertising", "Email Campaigns", "Analytics & Reporting"],
    href: "/services/digital-marketing",
  },
  {
    id: "web-development",
    icon: <FaCode size={26} />,
    title: "Web Development",
    tagline: "Fast, modern & scalable",
    desc: "From landing pages to full-stack web apps, we build lightning-fast, responsive websites that convert visitors into customers.",
    features: ["Next.js / React", "Custom CMS", "E-commerce", "API Integrations"],
    href: "/services/web-development",
  },
  {
    id: "seo-optimization",
    icon: <FaSearch size={26} />,
    title: "SEO Optimization",
    tagline: "Rank higher, get found",
    desc: "Dominate search results with our proven SEO strategies — technical audits, on-page optimization, link building, and content strategy.",
    features: ["Technical SEO Audit", "Keyword Research", "On-Page SEO", "Link Building"],
    href: "/services/seo-optimization",
  },
  {
    id: "video-editing",
    icon: <FaVideo size={26} />,
    title: "Video Editing",
    tagline: "Cinematic storytelling",
    desc: "We transform raw footage into compelling visual stories — with precise editing, motion graphics, and color grading that captivate audiences.",
    features: ["Reels & Short-Form", "YouTube Production", "Motion Graphics", "Color Grading"],
    href: "/services/video-editing",
  },
  {
    id: "graphic-designing",
    icon: <FaPaintBrush size={26} />,
    title: "Graphic Designing",
    tagline: "Visuals that speak",
    desc: "From brand identity to marketing materials, our designers craft stunning visuals that communicate your message and make you unforgettable.",
    features: ["Brand Identity", "Social Media Graphics", "Print Design", "UI Mockups"],
    href: "/services/graphic-designing",
  },
  {
    id: "python-development",
    icon: <FaPython size={26} />,
    title: "Python Development",
    tagline: "Scripts & backend power",
    desc: "Custom Python solutions — automation scripts, web scrapers, data pipelines, REST APIs, and backend systems built for performance.",
    features: ["Automation Scripts", "Web Scraping", "Data Pipelines", "REST APIs"],
    href: "/services/python-development",
  },
  {
    id: "ai-automation",
    icon: <FaRobot size={26} />,
    title: "AI Automation",
    tagline: "Work smarter with AI",
    desc: "We integrate AI and automation into your workflows to eliminate repetitive tasks, reduce costs, and unlock new levels of efficiency.",
    features: ["Chatbot Development", "Workflow Automation", "AI Integrations", "Process Optimization"],
    href: "/services/ai-automation",
  },
  {
    id: "bookkeeping-accounting",
    icon: <FaCalculator size={26} />,
    title: "Bookkeeping & Accounting",
    tagline: "Clean books, clear mind",
    desc: "Accurate, reliable bookkeeping and accounting services to keep your finances in order, taxes ready, and business decisions informed.",
    features: ["Monthly Bookkeeping", "Financial Reporting", "Tax Preparation", "Payroll Management"],
    href: "/services/bookkeeping-accounting",
  },
  {
    id: "go-high-level",
    icon: <FaBolt size={26} />,
    title: "GHL / Go High Level",
    tagline: "CRM & funnel mastery",
    desc: "Full GHL setup and management — from CRM configuration and funnel building to automation sequences and reputation management.",
    features: ["CRM Setup & Config", "Funnel Building", "Automation Sequences", "Reputation Management"],
    href: "/services/go-high-level",
  },
];

const stats = [
  { value: "150+", label: "Projects Delivered" },
  { value: "98%", label: "Client Satisfaction" },
  { value: "40+", label: "Expert Team Members" },
  { value: "5+", label: "Years of Excellence" },
];

/* ─────────────────────────────────────────
   Animated Counter
───────────────────────────────────────── */
function useCountUp(target: number, duration = 1500, start = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return count;
}

/* ─────────────────────────────────────────
   Service Card
───────────────────────────────────────── */
function ServiceCard({ service, index }: { service: typeof services[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.1 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        transitionDelay: `${index * 80}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
      className="group relative bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer"
    >
      {/* Blue slide-up bg on hover */}
      <div
        className={`absolute inset-0 bg-blue-600 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          hovered ? "translate-y-0" : "translate-y-full"
        }`}
      />

      {/* Decorative circle */}
      <div className="absolute -top-8 -right-8 w-32 h-32 rounded-full bg-blue-50 group-hover:bg-blue-500/30 transition-colors duration-500" />

      <div className="relative z-10 p-7">
        {/* Icon */}
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 transition-all duration-300 ${
            hovered ? "bg-white text-blue-600 scale-110" : "bg-blue-600 text-white"
          }`}
        >
          {service.icon}
        </div>

        {/* Tagline */}
        <p className={`text-xs font-bold uppercase tracking-widest mb-1 transition-colors duration-300 ${hovered ? "text-blue-200" : "text-blue-500"}`}>
          {service.tagline}
        </p>

        {/* Title */}
        <h3 className={`text-xl font-bold mb-3 transition-colors duration-300 ${hovered ? "text-white" : "text-gray-800"}`}>
          {service.title}
        </h3>

        {/* Desc */}
        <p className={`text-sm leading-relaxed mb-5 transition-colors duration-300 ${hovered ? "text-blue-100" : "text-gray-500"}`}>
          {service.desc}
        </p>

        {/* Features */}
        <ul className="space-y-1.5 mb-6">
          {service.features.map((f) => (
            <li key={f} className="flex items-center gap-2">
              <FaCheckCircle
                size={13}
                className={`shrink-0 transition-colors duration-300 ${hovered ? "text-blue-200" : "text-blue-500"}`}
              />
              <span className={`text-sm transition-colors duration-300 ${hovered ? "text-blue-100" : "text-gray-600"}`}>{f}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <Link
          href={service.href}
          className={`inline-flex items-center gap-2 text-sm font-semibold transition-all duration-300 group/link ${
            hovered ? "text-white" : "text-blue-600"
          }`}
        >
          Learn More
          <FiArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          />
        </Link>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Stat Card
───────────────────────────────────────── */
function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const numericVal = parseInt(stat.value.replace(/\D/g, ""));
  const suffix = stat.value.replace(/[0-9]/g, "");
  const count = useCountUp(numericVal, 1600, visible);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${index * 100}ms`, opacity: visible ? 1 : 0, transform: visible ? "translateY(0)" : "translateY(20px)", transition: "opacity 0.5s ease, transform 0.5s ease" }}
      className="text-center"
    >
      <p className="text-5xl font-black text-blue-600 tracking-tight">
        {visible ? count : 0}{suffix}
      </p>
      <p className="text-gray-500 text-sm font-medium mt-1">{stat.label}</p>
    </div>
  );
}

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function ServicesPage() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", "Marketing", "Development", "Creative", "Operations"];

  const filterMap: Record<string, string[]> = {
    Marketing: ["digital-marketing", "seo-optimization"],
    Development: ["web-development", "python-development", "ai-automation", "go-high-level"],
    Creative: ["video-editing", "graphic-designing"],
    Operations: ["bookkeeping-accounting"],
  };

  const filtered =
    activeFilter === "All"
      ? services
      : services.filter((s) => filterMap[activeFilter]?.includes(s.id));

  return (
    <main className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative bg-gray-800 overflow-hidden pt-40 pb-28">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Blue glow blobs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full blur-[120px] opacity-20" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-400 rounded-full blur-[100px] opacity-15" />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 border border-blue-500/30 bg-blue-500/10 px-4 py-2 rounded-full mb-6">
            <FaStar size={10} /> What We Do Best
          </span>
          <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-6">
            Services That <br />
            <span className="text-blue-500">Drive Results</span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            From marketing to automation, we deliver end-to-end digital solutions that grow your business, save your time, and amplify your brand.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-8 py-4 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5"
            >
              Get a Free Quote <FaArrowRight size={13} />
            </Link>
            <Link
              href="#services"
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white font-semibold text-sm px-8 py-4 rounded-full border border-white/20 transition-all duration-200"
            >
              Explore Services
            </Link>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-14 fill-white">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((s, i) => <StatCard key={s.label} stat={s} index={i} />)}
        </div>
      </section>

      {/* ── Services Grid ── */}
      <section id="services" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">

          {/* Section header */}
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Our Expertise</p>
            <h2 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tight mb-4">
              Everything Your Business Needs
            </h2>
            <p className="text-gray-500 text-lg max-w-xl mx-auto">
              Nine specialized services, one dedicated team — all focused on your success.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap justify-center gap-2.5 mb-12">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`text-sm font-semibold px-5 py-2 rounded-full border transition-all duration-200 cursor-pointer ${
                  activeFilter === f
                    ? "bg-blue-600 text-white border-blue-600 shadow-md shadow-blue-600/20"
                    : "bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600"
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          {/* Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Process Section ── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">How We Work</p>
            <h2 className="text-4xl font-black text-gray-800 tracking-tight mb-4">Our Simple Process</h2>
            <p className="text-gray-500 max-w-xl mx-auto">From discovery to delivery — a clear, transparent process every step of the way.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 relative">
            {/* connector line */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-blue-100 z-0" />
            {[
              { step: "01", title: "Discovery", desc: "We understand your goals, audience, and challenges in a free consultation." },
              { step: "02", title: "Strategy", desc: "We design a tailored roadmap built around your specific objectives." },
              { step: "03", title: "Execution", desc: "Our team delivers with precision, speed, and constant communication." },
              { step: "04", title: "Growth", desc: "We measure, optimize, and scale results for long-term success." },
            ].map((item, i) => (
              <div key={item.step} className="relative z-10 text-center group">
                <div className="w-20 h-20 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-black mx-auto mb-5 group-hover:scale-110 group-hover:shadow-xl group-hover:shadow-blue-600/25 transition-all duration-300">
                  {item.step}
                </div>
                <h3 className="text-lg font-bold text-gray-800 mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 bg-gray-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[140px] opacity-20" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400 rounded-full blur-[100px] opacity-10" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Ready to Start?</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-5">
            Let's Build Something <span className="text-blue-500">Great Together</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Tell us about your project and we'll get back to you within 24 hours with a free proposal.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base px-10 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1"
          >
            Start Your Project <FaArrowRight size={14} />
          </Link>
        </div>
      </section>

    </main>
  );
}