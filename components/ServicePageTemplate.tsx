"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import Link from "next/link";
import { FaArrowRight, FaCheckCircle, FaStar, FaArrowLeft } from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

/* ── Types ── */
export interface ServiceFeature {
  icon: ReactNode;
  title: string;
  desc: string;
}

export interface ServicePageData {
  slug: string;
  icon: ReactNode;
  category: string;
  title: string;
  tagline: string;
  heroDesc: string;
  overview: string;
  features: ServiceFeature[];
  benefits: string[];
  process: { step: string; title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  relatedLinks: { title: string; href: string }[];
}

/* ── Scroll-reveal hook ── */
function useReveal(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) setVisible(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return { ref, visible };
}

/* ── Reveal wrapper ── */
function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(28px)",
        transition: "opacity 0.65s ease, transform 0.65s ease",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/* ── FAQ Item ── */
function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-gray-100 rounded-2xl overflow-hidden">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left bg-white hover:bg-gray-50 transition-colors duration-200 cursor-pointer"
      >
        <span className="font-semibold text-gray-800 text-base">{q}</span>
        <span
          className={`shrink-0 w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold transition-transform duration-300 ${open ? "rotate-45" : ""}`}
        >
          +
        </span>
      </button>
      <div
        style={{
          maxHeight: open ? "300px" : "0px",
          transition: "max-height 0.4s cubic-bezier(0.16,1,0.3,1)",
          overflow: "hidden",
        }}
      >
        <p className="px-6 pb-5 text-gray-500 text-sm leading-relaxed">{a}</p>
      </div>
    </div>
  );
}

/* ── Feature Card ── */
function FeatureCard({ feature, index }: { feature: ServiceFeature; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${index * 70}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(28px)",
        transition: "opacity 0.65s ease, transform 0.65s ease",
      }}
      className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-600/5 hover:-translate-y-1 transition-all duration-300 h-full"
    >
      <div className="w-12 h-12 rounded-xl bg-blue-600 text-white flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-blue-700 transition-all duration-300">
        {feature.icon}
      </div>
      <h3 className="font-bold text-gray-800 mb-2">{feature.title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed">{feature.desc}</p>
    </div>
  );
}

/* ── Process Item ── */
function ProcessItem({ item, index }: { item: { step: string; title: string; desc: string }; index: number }) {
  const { ref, visible } = useReveal();
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${index * 80}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(24px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
      className="group flex gap-6 items-start bg-gray-50 hover:bg-blue-600 rounded-2xl p-6 border border-gray-100 hover:border-blue-600 transition-all duration-300 cursor-default"
    >
      <div className="w-14 h-14 shrink-0 rounded-xl bg-blue-600 group-hover:bg-white text-white group-hover:text-blue-600 flex items-center justify-center text-xl font-black transition-all duration-300">
        {item.step}
      </div>
      <div>
        <h3 className="font-bold text-gray-800 group-hover:text-white text-base mb-1 transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-sm text-gray-500 group-hover:text-blue-100 leading-relaxed transition-colors duration-300">
          {item.desc}
        </p>
      </div>
    </div>
  );
}

/* ── Main Template ── */
export default function ServicePageTemplate({ data }: { data: ServicePageData }) {
  return (
    <main className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative bg-gray-800 overflow-hidden pt-40 pb-32">
        {/* Grid texture */}
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#ffffff 1px,transparent 1px),linear-gradient(90deg,#ffffff 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Glow blobs */}
        <div className="absolute -top-10 left-1/3 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[130px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-blue-400 rounded-full blur-[100px] opacity-15 pointer-events-none" />

        <div className="relative z-10 max-w-5xl mx-auto px-6">
          {/* Back link */}
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium mb-10 transition-colors duration-200 group"
          >
            <FaArrowLeft size={12} className="group-hover:-translate-x-1 transition-transform duration-200" />
            All Services
          </Link>

          <div className="flex flex-col md:flex-row md:items-center gap-10">
            <div className="flex-1">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 border border-blue-500/30 bg-blue-500/10 px-4 py-2 rounded-full mb-6">
                <FaStar size={9} /> {data.category}
              </span>

              <h1 className="text-5xl md:text-6xl font-black text-white leading-[1.08] tracking-tight mb-5">
                {data.title}
                <br />
                <span className="text-blue-500">{data.tagline}</span>
              </h1>

              <p className="text-gray-400 text-lg leading-relaxed max-w-xl mb-10">
                {data.heroDesc}
              </p>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm px-8 py-4 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5"
                >
                  Get a Free Quote <FaArrowRight size={12} />
                </Link>
                <Link
                  href="#overview"
                  className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm px-8 py-4 rounded-full transition-all duration-200"
                >
                  See How It Works
                </Link>
              </div>
            </div>

            {/* Icon card */}
            <div className="shrink-0">
              <div className="w-40 h-40 rounded-3xl bg-blue-600/20 border border-blue-500/30 backdrop-blur-sm flex items-center justify-center text-blue-400 shadow-2xl text-7xl">
                {data.icon}
              </div>
            </div>
          </div>
        </div>

        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0]">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-14 fill-white">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* ── Overview ── */}
      <section id="overview" className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-14 items-center">
            <Reveal>
              <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Overview</p>
              <h2 className="text-4xl font-black text-gray-800 tracking-tight mb-5">
                What Is {data.title}?
              </h2>
              <p className="text-gray-500 text-base leading-relaxed mb-6">{data.overview}</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-blue-600 font-semibold text-sm hover:gap-3 transition-all duration-200 group"
              >
                Let&apos;s Talk
                <FiArrowUpRight size={15} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-200" />
              </Link>
            </Reveal>

            <Reveal delay={120}>
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <p className="text-sm font-bold text-gray-800 mb-5">Key Benefits</p>
                <ul className="space-y-3">
                  {data.benefits.map((b, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <FaCheckCircle size={15} className="text-blue-600 mt-0.5 shrink-0" />
                      <span className="text-gray-600 text-sm leading-snug">{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Features ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">What&apos;s Included</p>
            <h2 className="text-4xl font-black text-gray-800 tracking-tight mb-4">
              Our {data.title} Services
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              Everything you need, delivered with precision and expertise.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.features.map((f, i) => (
              <FeatureCard key={i} feature={f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Process ── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">How We Work</p>
            <h2 className="text-4xl font-black text-gray-800 tracking-tight mb-4">Our Process</h2>
            <p className="text-gray-500 max-w-xl mx-auto">
              A transparent, step-by-step approach tailored to your project.
            </p>
          </Reveal>

          <div className="space-y-5">
            {data.process.map((p, i) => (
              <ProcessItem key={i} item={p} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQs ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">FAQs</p>
            <h2 className="text-4xl font-black text-gray-800 tracking-tight">Common Questions</h2>
          </Reveal>
          <div className="space-y-3">
            {data.faqs.map((faq, i) => (
              <Reveal key={i} delay={i * 60}>
                <FaqItem q={faq.q} a={faq.a} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Related Services ── */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="mb-8">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-2">Explore More</p>
            <h2 className="text-2xl font-black text-gray-800">Related Services</h2>
          </Reveal>
          <div className="flex flex-wrap gap-3">
            {data.relatedLinks.map((r, i) => (
              <Reveal key={i} delay={i * 50}>
                <Link
                  href={r.href}
                  className="inline-flex items-center gap-2 bg-gray-50 hover:bg-blue-600 text-gray-700 hover:text-white border border-gray-200 hover:border-blue-600 text-sm font-semibold px-5 py-2.5 rounded-full transition-all duration-200"
                >
                  {r.title} <FiArrowUpRight size={13} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="py-20 bg-gray-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[140px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400 rounded-full blur-[100px] opacity-10 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Ready to Start?</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-5">
            Let&apos;s Build Something{" "}
            <span className="text-blue-500">Great Together</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Get a free consultation and proposal for your {data.title.toLowerCase()} project — no strings attached.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-base px-10 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1"
          >
            Get Started Now <FaArrowRight size={14} />
          </Link>
        </div>
      </section>

    </main>
  );
}