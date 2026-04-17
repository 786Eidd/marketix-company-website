"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import Link from "next/link";
import {
  FaStar, FaRocket, FaCheckCircle, FaTimes, FaUsers,
  FaArrowRight, FaLightbulb, FaBullseye, FaShieldAlt,
  FaHeadset, FaCertificate, FaChalkboardTeacher,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

/* ─────────────────────────────────────────
   Scroll Reveal Hook  (same as about page)
───────────────────────────────────────── */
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

/* ─────────────────────────────────────────
   Reveal Wrapper  (same as about page)
───────────────────────────────────────── */
function Reveal({
  children, delay = 0, className = "", direction = "up",
}: {
  children: ReactNode; delay?: number; className?: string; direction?: "up" | "left" | "right";
}) {
  const { ref, visible } = useReveal();
  const translate =
    direction === "left"  ? "translateX(-28px)" :
    direction === "right" ? "translateX(28px)"  :
                            "translateY(28px)";
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        opacity:   visible ? 1 : 0,
        transform: visible ? "translate(0)" : translate,
        transition: "opacity 0.65s ease, transform 0.65s ease",
      }}
      className={className}
    >
      {children}
    </div>
  );
}

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const plans = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Perfect for beginners",
    icon: <FaLightbulb size={20} />,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    monthly: 4_999,
    yearly: 3_499,
    featured: false,
    cta: "Get Started",
    features: [
      { text: "Access to 1 course of your choice",      included: true  },
      { text: "Self-paced learning modules",            included: true  },
      { text: "Course completion certificate",          included: true  },
      { text: "Community forum access",                 included: true  },
      { text: "Basic study materials PDF",              included: true  },
      { text: "Email support",                          included: true  },
      { text: "Live Q&A sessions",                      included: false },
      { text: "1-on-1 mentoring",                       included: false },
      { text: "Job placement support",                  included: false },
    ],
  },
  {
    id: "professional",
    name: "Professional",
    tagline: "Our most popular plan",
    icon: <FaStar size={20} />,
    iconBg: "bg-blue-600",
    iconColor: "text-white",
    monthly: 9_999,
    yearly: 6_999,
    featured: true,
    cta: "Enroll Now",
    features: [
      { text: "Access to 3 courses of your choice",     included: true  },
      { text: "Self-paced learning modules",            included: true  },
      { text: "Course completion certificates",         included: true  },
      { text: "Community + Discord access",             included: true  },
      { text: "Standard course materials kit",          included: true  },
      { text: "Priority email support",                 included: true  },
      { text: "Monthly live Q&A sessions",              included: true  },
      { text: "1-on-1 mentoring",                       included: false },
      { text: "Job placement support",                  included: false },
    ],
  },
  {
    id: "advanced",
    name: "Advanced",
    tagline: "For ambitious learners",
    icon: <FaRocket size={20} />,
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
    monthly: 17_999,
    yearly: 12_599,
    featured: false,
    cta: "Go Advanced",
    features: [
      { text: "Unlimited course access",               included: true  },
      { text: "Self-paced + recorded sessions",        included: true  },
      { text: "Course completion certificates",        included: true  },
      { text: "Community + Discord access",            included: true  },
      { text: "Premium course material bundle",        included: true  },
      { text: "Priority & phone support",              included: true  },
      { text: "Weekly live training sessions",         included: true  },
      { text: "2 one-on-one mentoring sessions",       included: true  },
      { text: "Job placement assistance",              included: true  },
    ],
  },
  {
    id: "enterprise",
    name: "Enterprise",
    tagline: "For teams & organizations",
    icon: <FaUsers size={20} />,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
    monthly: null,
    yearly: null,
    featured: false,
    cta: "Contact Us",
    features: [
      { text: "Unlimited team enrollment",             included: true  },
      { text: "Custom training curriculum",            included: true  },
      { text: "All certificates & materials",         included: true  },
      { text: "Private community workspace",           included: true  },
      { text: "Premium+ content library",              included: true  },
      { text: "Dedicated account manager",             included: true  },
      { text: "Daily live sessions & workshops",       included: true  },
      { text: "Unlimited 1-on-1 mentoring",            included: true  },
      { text: "On-site training available",            included: true  },
    ],
  },
];

const compareRows = [
  { label: "Course access",        starter: "1 course",  pro: "3 courses", advanced: "Unlimited", enterprise: "Unlimited" },
  { label: "Live sessions",        starter: false,        pro: "Monthly",   advanced: "Weekly",    enterprise: "Daily"     },
  { label: "1-on-1 mentoring",     starter: false,        pro: false,       advanced: "2 sessions",enterprise: "Unlimited" },
  { label: "Certificate",          starter: true,         pro: true,        advanced: true,        enterprise: true        },
  { label: "Job placement",        starter: false,        pro: false,       advanced: true,        enterprise: true        },
  { label: "Community access",     starter: true,         pro: true,        advanced: true,        enterprise: true        },
  { label: "Study materials",      starter: "Basic",      pro: "Standard",  advanced: "Premium",   enterprise: "Premium+"  },
  { label: "Priority support",     starter: false,        pro: false,       advanced: true,        enterprise: true        },
  { label: "Team enrollment",      starter: false,        pro: false,       advanced: false,       enterprise: true        },
  { label: "On-site training",     starter: false,        pro: false,       advanced: false,       enterprise: true        },
];

const faqs = [
  {
    q: "Can I switch plans after enrolling?",
    a: "Yes — you can upgrade at any time and we will prorate the difference. Downgrades take effect at your next billing cycle.",
  },
  {
    q: "Are courses available online or in-person?",
    a: "Marketix International offers both in-person sessions at our Gilgit campus and online modules so you can learn at your own pace from anywhere in Pakistan.",
  },
  {
    q: "What payment methods are accepted?",
    a: "We accept bank transfers, EasyPaisa, JazzCash, and cash at our Gilgit office. Instalment plans are available — contact us to arrange one.",
  },
  {
    q: "Is there a free trial?",
    a: "We offer a free introductory session for all new students before any commitment. Reach out via our Get In Touch page to book yours.",
  },
  {
    q: "Do I receive a certificate on completion?",
    a: "All paid plans include an official Marketix International completion certificate recognised by our industry partners, suitable for your freelancing portfolio.",
  },
  {
    q: "What if I miss a live session?",
    a: "Professional plan and above sessions are recorded and available within 24 hours, so you never miss any content.",
  },
];

const trustItems = [
  { icon: <FaCertificate size={22} />,     title: "Accredited Certificates",    desc: "Industry-recognised on every major freelance platform." },
  { icon: <FaChalkboardTeacher size={22}/>, title: "Expert Instructors",        desc: "Trained by professionals with real-world project experience." },
  { icon: <FaShieldAlt size={22} />,       title: "Money-Back Guarantee",      desc: "Not satisfied in the first 7 days? We will refund you in full." },
  { icon: <FaHeadset size={22} />,         title: "Dedicated Support",         desc: "Our team is reachable 6 days a week to help you succeed." },
];

/* ─────────────────────────────────────────
   Cell helper for comparison table
───────────────────────────────────────── */
function Cell({ val }: { val: boolean | string }) {
  if (val === true)  return <FaCheckCircle className="mx-auto text-blue-500" size={16} />;
  if (val === false) return <FaTimes       className="mx-auto text-gray-300" size={14} />;
  return <span className="text-gray-700 text-sm font-medium">{val}</span>;
}

/* ─────────────────────────────────────────
   FAQ Item
───────────────────────────────────────── */
function FaqItem({ q, a, index }: { q: string; a: string; index: number }) {
  const [open, setOpen] = useState(false);
  return (
    <Reveal delay={index * 60}>
      <div className="border-b border-gray-100 last:border-0">
        <button
          onClick={() => setOpen(!open)}
          className="w-full flex justify-between items-center py-5 text-left gap-4 group"
        >
          <span className="font-bold text-gray-800 text-base group-hover:text-blue-600 transition-colors duration-200">
            {q}
          </span>
          <span
            className={`w-8 h-8 min-w-[2rem] rounded-full flex items-center justify-center border transition-all duration-300 ${
              open
                ? "bg-blue-600 border-blue-600 text-white rotate-45"
                : "bg-gray-50 border-gray-200 text-gray-500"
            }`}
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </span>
        </button>
        <div
          style={{
            maxHeight: open ? "200px" : "0",
            overflow: "hidden",
            transition: "max-height 0.4s cubic-bezier(0.4,0,0.2,1)",
          }}
        >
          <p className="text-gray-500 text-sm leading-relaxed pb-5">{a}</p>
        </div>
      </div>
    </Reveal>
  );
}

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function PricingPage() {
  const [isYearly, setIsYearly] = useState(false);

  const fmt = (n: number) =>
    "PKR " + n.toLocaleString("en-PK");

  return (
    <main className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden h-[480px] flex items-center">
        {/* Dark bg with grid texture — same pattern as about hero */}
        <div className="absolute inset-0 bg-gray-900" />
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* Glow orbs */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[130px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 w-[300px] h-[300px] bg-indigo-500 rounded-full blur-[100px] opacity-10 pointer-events-none" />

        <div className="relative z-10 w-10/12 mx-auto text-center">
          <span className="inline-flex items-center mt-20 gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 border border-blue-500/30 bg-blue-500/10 px-4 py-2 rounded-full mb-6">
            <FaStar size={9} /> Transparent Pricing
          </span>
          <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-5">
            Invest in Your <span className="text-blue-500">Future</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl mx-auto leading-relaxed mb-10">
            Choose the plan that fits your learning goals. All plans include access to our expert-led sessions and supportive community.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center gap-4 bg-white/10 border border-white/15 rounded-full px-6 py-3">
            <span className={`text-sm font-semibold transition-colors ${!isYearly ? "text-white" : "text-gray-400"}`}>
              Monthly
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${isYearly ? "bg-blue-600" : "bg-gray-600"}`}
            >
              <span
                className="absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300"
                style={{ transform: isYearly ? "translateX(24px)" : "translateX(0)" }}
              />
            </button>
            <span className={`text-sm font-semibold transition-colors ${isYearly ? "text-white" : "text-gray-400"}`}>
              Yearly
            </span>
            <span className="bg-blue-600 text-white text-[11px] font-bold px-2.5 py-1 rounded-full">
              Save 30%
            </span>
          </div>
        </div>

        {/* Wave — same as about page */}
        <div className="absolute bottom-0 left-0 w-full z-20 overflow-hidden leading-[0]">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-14 fill-white">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* ── Pricing Cards ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {plans.map((plan, i) => (
              <Reveal key={plan.id} delay={i * 100}>
                <div
                  className={`relative rounded-3xl p-8 h-full flex flex-col transition-all duration-300 hover:-translate-y-2 ${
                    plan.featured
                      ? "bg-gray-900 shadow-2xl shadow-blue-600/20 border-2 border-blue-600"
                      : "bg-white border border-gray-100 shadow-sm hover:shadow-xl hover:shadow-blue-600/5 hover:border-blue-100"
                  }`}
                >
                  {/* Popular badge */}
                  {plan.featured && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-xs font-bold px-5 py-1.5 rounded-full tracking-wide whitespace-nowrap">
                      Most Popular
                    </div>
                  )}

                  {/* Icon */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${plan.featured ? "bg-blue-600 text-white" : `${plan.iconBg} ${plan.iconColor}`}`}>
                    {plan.icon}
                  </div>

                  {/* Name & tagline */}
                  <h3 className={`text-xl font-black tracking-tight mb-1 ${plan.featured ? "text-white" : "text-gray-800"}`}>
                    {plan.name}
                  </h3>
                  <p className={`text-sm mb-6 ${plan.featured ? "text-gray-400" : "text-gray-500"}`}>
                    {plan.tagline}
                  </p>

                  {/* Price */}
                  <div className="mb-1">
                    {plan.monthly !== null ? (
                      <>
                        <div className="flex items-baseline gap-1">
                          <span className={`text-sm font-semibold mt-1 ${plan.featured ? "text-blue-400" : "text-blue-600"}`}>PKR</span>
                          <span className={`text-5xl font-black tracking-tight ${plan.featured ? "text-white" : "text-gray-800"}`}>
                            {(isYearly ? plan.yearly! : plan.monthly).toLocaleString("en-PK")}
                          </span>
                          <span className={`text-sm ${plan.featured ? "text-gray-500" : "text-gray-400"}`}>/mo</span>
                        </div>
                        {isYearly && (
                          <p className={`text-xs mt-1 line-through ${plan.featured ? "text-gray-600" : "text-gray-400"}`}>
                            PKR {plan.monthly.toLocaleString("en-PK")}/mo
                          </p>
                        )}
                      </>
                    ) : (
                      <span className={`text-4xl font-black tracking-tight ${plan.featured ? "text-white" : "text-gray-800"}`}>
                        Custom
                      </span>
                    )}
                  </div>

                  {/* Divider */}
                  <div className={`my-6 h-px ${plan.featured ? "bg-white/10" : "bg-gray-100"}`} />

                  {/* Features */}
                  <ul className="space-y-3 flex-1 mb-8">
                    {plan.features.map((f, fi) => (
                      <li key={fi} className="flex items-start gap-2.5 text-sm">
                        {f.included ? (
                          <FaCheckCircle
                            size={13}
                            className={`mt-0.5 flex-shrink-0 ${plan.featured ? "text-blue-400" : "text-blue-500"}`}
                          />
                        ) : (
                          <FaTimes
                            size={13}
                            className="mt-0.5 flex-shrink-0 text-gray-300"
                          />
                        )}
                        <span className={f.included
                          ? plan.featured ? "text-gray-300" : "text-gray-600"
                          : plan.featured ? "text-gray-600" : "text-gray-400"
                        }>
                          {f.text}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href={plan.id === "enterprise" ? "/contact" : "/courses"}
                    className={`w-full inline-flex items-center justify-center gap-2 font-bold text-sm px-6 py-4 rounded-2xl transition-all duration-200 hover:-translate-y-0.5 ${
                      plan.featured
                        ? "bg-blue-600 hover:bg-blue-500 text-white hover:shadow-xl hover:shadow-blue-600/30"
                        : "bg-gray-900 hover:bg-gray-800 text-white hover:shadow-lg"
                    }`}
                  >
                    {plan.cta} <FaArrowRight size={11} />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Trust Badges ── */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {trustItems.map((t, i) => (
              <Reveal key={t.title} delay={i * 80}>
                <div className="flex flex-col items-center text-center group p-6 bg-white rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/5 transition-all duration-300">
                  <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    {t.icon}
                  </div>
                  <h4 className="font-black text-gray-800 text-sm mb-2 tracking-tight">{t.title}</h4>
                  <p className="text-gray-500 text-xs leading-relaxed">{t.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Feature Comparison Table ── */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Side by Side</p>
            <h2 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tight">
              Compare <span className="text-blue-600">All Features</span>
            </h2>
            <p className="text-gray-500 mt-4 text-base max-w-lg mx-auto">
              See exactly what is included in each plan before you enroll.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-gray-100 overflow-hidden shadow-sm shadow-blue-600/5">
              <table className="w-full text-sm" style={{ tableLayout: "fixed" }}>
                <thead>
                  <tr>
                    <th className="bg-gray-900 text-white text-left px-6 py-4 font-bold text-xs uppercase tracking-wider w-[30%] rounded-tl-3xl">Feature</th>
                    {["Starter", "Professional", "Advanced", "Enterprise"].map((h, i) => (
                      <th
                        key={h}
                        className={`px-4 py-4 font-bold text-xs uppercase tracking-wider text-center ${
                          h === "Professional"
                            ? "bg-blue-600 text-white"
                            : "bg-gray-900 text-white"
                        } ${i === 3 ? "rounded-tr-3xl" : ""}`}
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {compareRows.map((row, ri) => (
                    <tr key={row.label} className={ri % 2 === 0 ? "bg-white" : "bg-gray-50/60"}>
                      <td className="px-6 py-4 font-semibold text-gray-700">{row.label}</td>
                      <td className="px-4 py-4 text-center"><Cell val={row.starter} /></td>
                      <td className="px-4 py-4 text-center bg-blue-50/40"><Cell val={row.pro} /></td>
                      <td className="px-4 py-4 text-center"><Cell val={row.advanced} /></td>
                      <td className="px-4 py-4 text-center"><Cell val={row.enterprise} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FAQ ── */}
      <section className="py-24 bg-gray-50 border-y border-gray-100">
        <div className="max-w-3xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Got Questions?</p>
            <h2 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tight">
              Frequently Asked <span className="text-blue-600">Questions</span>
            </h2>
          </Reveal>
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm px-8 py-2">
            {faqs.map((f, i) => (
              <FaqItem key={i} {...f} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner — same dark style as about page ── */}
      <section className="py-20 bg-gray-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[140px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400 rounded-full blur-[100px] opacity-10 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Start Your Journey</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-5">
            Ready to <span className="text-blue-500">Join Us?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Join hundreds of students already building careers in Gilgit and beyond. Your digital future starts today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-9 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1"
            >
              Enroll Now <FaArrowRight size={13} />
            </Link>
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm px-9 py-4 rounded-full transition-all duration-200"
            >
              View Courses <FiArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}