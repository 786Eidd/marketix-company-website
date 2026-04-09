"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import teamImg from "@/app/assets/about/teamImg.png";
import TestimonialSlider from "@/components/TestimonialSlider";
import { testimonials } from "@/app/data/testimonials";
import FAQ from "@/components/FAQ";
import {
  FaFileAlt, FaCheck, FaPaintBrush, FaBook, FaVideo,
  FaCode, FaLaptop, FaBullhorn, FaArrowRight, FaStar,FaSearch,
  FaUsers, FaAward, FaRocket, FaChevronRight,
} from "react-icons/fa";

/* ─────────────────────────────────────────
   Scroll Reveal Hook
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

function Reveal({
  children, delay = 0, className = "", direction = "up",
}: {
  children: ReactNode; delay?: number; className?: string; direction?: "up" | "left" | "right";
}) {
  const { ref, visible } = useReveal();
  const translate =
    direction === "left" ? "translateX(-32px)" :
    direction === "right" ? "translateX(32px)" :
    "translateY(28px)";
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        opacity: visible ? 1 : 0,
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
   CountUp
───────────────────────────────────────── */
function CountUp({ target, suffix, start }: { target: number; suffix: string; start: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let t: number | null = null;
    const dur = 1800;
    const step = (ts: number) => {
      if (!t) t = ts;
      const p = Math.min((ts - t) / dur, 1);
      setCount(Math.floor(p * target));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, start]);
  return <>{start ? count : 0}{suffix}</>;
}

function StatCard({ stat, index }: { stat: { icon: ReactNode; value: string; label: string }; index: number }) {
  const { ref, visible } = useReveal(0.3);
  const num = parseInt(stat.value.replace(/\D/g, ""));
  const suffix = stat.value.replace(/[0-9]/g, "");
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${index * 100}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(20px)",
        transition: "opacity 0.55s ease, transform 0.55s ease",
      }}
      className="flex flex-col items-center text-center group"
    >
      <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 border border-blue-100 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
        {stat.icon}
      </div>
      <p className="text-3xl md:text-4xl font-black text-blue-600 tracking-tight">
        <CountUp target={num} suffix={suffix} start={visible} />
      </p>
      <p className="text-gray-500 text-sm font-medium mt-1">{stat.label}</p>
    </div>
  );
}

function ServiceCard({ service, index }: {
  service: { id: number; title: string; description: string; icon: ReactNode; href: string };
  index: number;
}) {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${index * 70}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`group bg-white rounded-3xl border p-7 flex flex-col gap-4 shadow-sm transition-all duration-300 ${
        hovered ? "shadow-2xl shadow-blue-600/10 -translate-y-2 border-blue-100" : "border-gray-100"
      }`}
    >
      <div
        className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 border border-blue-100 flex items-center justify-center transition-all duration-300"
        style={{ transform: hovered ? "scale(1.1) rotate(-5deg)" : "scale(1) rotate(0)" }}
      >
        {service.icon}
      </div>
      <div className="flex-1">
        <h3 className="text-lg font-black text-gray-800 mb-2 tracking-tight">{service.title}</h3>
        <p className="text-gray-500 text-sm leading-relaxed">{service.description}</p>
      </div>
      <Link
        href={service.href}
        className={`inline-flex items-center gap-2 text-sm font-bold transition-all duration-300 ${
          hovered ? "text-blue-600" : "text-gray-400"
        }`}
      >
        Discover More
        <FaChevronRight
          size={10}
          style={{ transform: hovered ? "translateX(4px)" : "translateX(0)" }}
          className="transition-transform duration-300"
        />
      </Link>
    </div>
  );
}

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const stats = [
  { icon: <FaUsers size={20} />, value: "500+", label: "Project Done" },
  { icon: <FaStar size={20} />, value: "20+", label: "Courses Offered" },
  { icon: <FaAward size={20} />, value: "100%", label: "Satisfaction Rate" },
  { icon: <FaRocket size={20} />, value: "2+", label: "Years Running" },
];

const services = [
  
  {
    id: 1, title: "Digital Marketing", href: "/services/digital-marketing",
    description: "Boost your online presence and reach your target audience with effective strategies.",
    icon: <FaBullhorn size={22} />,
  },
  
  {
    id: 2, title: "Web Development", href: "/services/web-development",
    description: "Build responsive and high-performance websites using the latest technologies.",
    icon: <FaCode size={22} />,
  },
  
  {
    id: 3, title: "Video Editing", href: "/services/video-editing",
    description: "We use proven, white-hat SEO strategies to push your website to the top of Google ",
    icon: <FaVideo size={22} />,
  }, 
  {
    id: 4, title: "Graphic Design", href: "/services/graphic-designing",
    description: "We provide professional graphic design services, crafting visually stunning and impactful designs.",
    icon: <FaPaintBrush size={22} />,
  },
  {
    id: 5, title: "Bookkeeping", href: "/services/bookkeeping-accounting",
    description: "Accurate bookkeeping solutions to help you manage finances efficiently and stay organized.",
    icon: <FaBook size={22} />,
  }, 
  {
    id: 6, title: "SEO Optimization", href: "/services/seo-optimization",
    description: "Accurate bookkeeping solutions to help you manage finances efficiently and stay organized.",
    icon: <FaSearch size={22} />,
  }, 
];

const checks = [
  "All In One IT Solution Company",
  "Amazing Expert Teams",
  "Quality Solution For Business",
  "24/7 Quick Supports",
];

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function Home() {
  const [heroVisible, setHeroVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setHeroVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="min-h-screen bg-white overflow-x-hidden">

      {/* ══════════════════════════════════
          HERO
      ══════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center bg-white overflow-hidden pt-28 md:pt-36 pb-16">
        {/* Background grid */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#1d4ed8 1px,transparent 1px),linear-gradient(90deg,#1d4ed8 1px,transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        {/* Blobs */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-100 rounded-full blur-[120px] opacity-60 pointer-events-none -translate-x-1/2 -translate-y-1/4" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-200 rounded-full blur-[100px] opacity-40 pointer-events-none translate-x-1/4 translate-y-1/4" />

        <div className="relative z-10 w-11/12 max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Copy */}
            <div>
              <div
                style={{
                  opacity: heroVisible ? 1 : 0,
                  transform: heroVisible ? "translateY(0)" : "translateY(16px)",
                  transition: "opacity 0.6s ease, transform 0.6s ease",
                }}
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-600 border border-blue-200 bg-blue-50 px-4 py-2 rounded-full mb-6"
              >
                <FaStar size={9} /> Gilgit&apos;s Leading Digital Hub
              </div>

              <h1
                style={{
                  opacity: heroVisible ? 1 : 0,
                  transform: heroVisible ? "translateY(0)" : "translateY(24px)",
                  transition: "opacity 0.7s ease 0.1s, transform 0.7s ease 0.1s",
                }}
                className="text-4xl sm:text-5xl md:text-6xl font-black text-gray-800 leading-[1.06] tracking-tight mb-6"
              >
                Transforming{" "}
                <span className="text-blue-600">Visions</span>{" "}
                into<br className="hidden sm:block" /> Digital Reality
              </h1>

              <p
                style={{
                  opacity: heroVisible ? 1 : 0,
                  transform: heroVisible ? "translateY(0)" : "translateY(20px)",
                  transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
                }}
                className="text-gray-500 text-base md:text-lg leading-relaxed mb-8 max-w-lg"
              >
                We are a full-service digital agency in Gilgit — specialising in web design, development, and digital marketing that grows brands and transforms careers.
              </p>

              <div
                style={{
                  opacity: heroVisible ? 1 : 0,
                  transform: heroVisible ? "translateY(0)" : "translateY(16px)",
                  transition: "opacity 0.7s ease 0.3s, transform 0.7s ease 0.3s",
                }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  href="/services"
                  className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-8 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1"
                >
                  Discover More <FaArrowRight size={12} />
                </Link>
                <Link
                  href="/about"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-sm px-8 py-4 rounded-full border border-gray-200 hover:border-blue-200 hover:text-blue-600 transition-all duration-200"
                >
                  Learn About Us
                </Link>
              </div>
            </div>

            {/* Hero image */}
            <div
              style={{
                opacity: heroVisible ? 1 : 0,
                transform: heroVisible ? "translateX(0)" : "translateX(40px)",
                transition: "opacity 0.8s ease 0.2s, transform 0.8s ease 0.2s",
              }}
              className="relative mt-8 lg:mt-0"
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-blue-600/10 border border-gray-100 h-[300px] sm:h-[380px] md:h-[460px]">
                <Image src={teamImg} alt="Marketix International team" fill className="object-cover hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/30 to-transparent" />
              </div>

              {/* Floating badge — students */}
              <div className="absolute -bottom-4 -left-4 md:-bottom-5 md:-left-8 hidden sm:flex items-center gap-2 bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3">
                <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white text-xs font-black flex-shrink-0">500+</div>
                <div>
                  <p className="text-xs font-black text-gray-800 leading-tight">Projects Done</p>
                  <p className="text-[10px] text-gray-400">Completed &amp; Placed</p>
                </div>
              </div>

              {/* Floating badge — rating */}
              <div className="absolute -top-4 -right-4 md:-top-5 md:-right-8 hidden sm:flex items-center gap-2 bg-white rounded-2xl shadow-xl border border-gray-100 px-4 py-3">
                <div className="flex gap-0.5">
                  {[1,2,3,4,5].map(s => <FaStar key={s} size={11} className="text-yellow-400" />)}
                </div>
                <p className="text-xs font-black text-gray-800">5 Rating</p>
              </div>

              {/* Accent block */}
              <div className="absolute -z-10 bottom-[-16px] right-[-16px] w-full h-full rounded-3xl bg-blue-600/8 border border-blue-100" />
            </div>
          </div>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] pointer-events-none">
          <svg viewBox="0 0 1440 48" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-10 fill-gray-50">
            <path d="M0,24 C360,48 1080,0 1440,24 L1440,48 L0,48 Z" />
          </svg>
        </div>
      </section>

      {/* ══════════════════════════════════
          STATS
      ══════════════════════════════════ */}
      <section className="py-16 bg-gray-50 border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          {stats.map((s, i) => <StatCard key={s.label} stat={s} index={i} />)}
        </div>
      </section>

      {/* ══════════════════════════════════
          ABOUT SNAPSHOT
      ══════════════════════════════════ */}
      <section className="py-24 bg-white">
        <div className="w-11/12 max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <div>
              <Reveal direction="left">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3 flex items-center gap-2">
                  <FaFileAlt size={11} /> About Our Company
                </p>
                <h2 className="text-3xl md:text-5xl font-black text-gray-800 leading-[1.1] tracking-tight mb-6">
                  Marketix International<br />
                  <span className="text-blue-600">in Gilgit</span>
                </h2>
              </Reveal>
              <Reveal delay={100} direction="left">
                <p className="text-gray-500 leading-relaxed mb-4">
                  Marketix International is a dynamic tech start-up based in Gilgit, dedicated to equipping individuals and businesses with essential freelancing skills. We offer short courses and diplomas in bookkeeping, graphic design, and more.
                </p>
              </Reveal>
              <Reveal delay={170} direction="left">
                <p className="text-gray-500 leading-relaxed mb-7">
                  Rooted in innovation and community, we foster growth through tailored training, collaboration, and knowledge sharing. Our expert team is committed to integrity, excellence, and creating opportunities.
                </p>
              </Reveal>
              <Reveal delay={230} direction="left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {checks.map((c, i) => (
                    <div key={i} className="flex items-center gap-2.5 text-gray-700 text-sm font-medium">
                      <div className="w-5 h-5 rounded-full bg-blue-50 border border-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                        <FaCheck size={9} />
                      </div>
                      {c}
                    </div>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={280} direction="left">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm px-8 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1"
                >
                  Learn More <FaArrowRight size={12} />
                </Link>
              </Reveal>
            </div>

            <Reveal direction="right" delay={100}>
              <div className="flex flex-col gap-4">
                <div className="rounded-3xl overflow-hidden h-56 md:h-72 border border-gray-100 shadow-lg relative">
                  <Image src={teamImg} alt="Team" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="flex gap-4 h-44 md:h-52">
                  <div className="w-8/12 rounded-3xl overflow-hidden border border-gray-100 shadow-lg relative">
                    <Image src={teamImg} alt="Team 2" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="w-4/12 rounded-3xl overflow-hidden border border-gray-100 shadow-lg relative">
                    <Image src={teamImg} alt="Team 3" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                    <div className="absolute inset-0 bg-blue-600/20" />
                  </div>
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          SERVICES
      ══════════════════════════════════ */}
      <section className="py-24 bg-gray-50">
        <div className="w-11/12 max-w-6xl mx-auto px-4">
          <Reveal className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Our Latest Services</p>
            <h2 className="text-3xl md:text-5xl font-black text-gray-800 tracking-tight leading-tight">
              What Kind of Services<br className="hidden sm:block" />
              <span className="text-blue-600"> We Are Offering</span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ServiceCard key={service.id} service={service} index={i} />
            ))}
          </div>

          <Reveal delay={200} className="text-center mt-12">
            <Link
              href="/services"
              className="inline-flex items-center gap-2 bg-white hover:bg-blue-600 text-blue-600 hover:text-white font-bold text-sm px-8 py-4 rounded-full border border-blue-200 hover:border-blue-600 transition-all duration-300 hover:shadow-xl hover:shadow-blue-600/20"
            >
              View All Services <FaArrowRight size={12} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ══════════════════════════════════
          VALUES
      ══════════════════════════════════ */}
      <section className="py-16 bg-white border-y border-gray-100">
        <div className="w-11/12 max-w-5xl mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Innovation", desc: "We stay ahead of digital trends, continuously updating our curriculum to reflect the real world." },
              { num: "02", title: "Community", desc: "Every student becomes part of a supportive, collaborative ecosystem long after graduation." },
              { num: "03", title: "Excellence", desc: "We never settle for average. Every course and deliverable is built to the highest standard." },
            ].map((v, i) => (
              <Reveal key={v.num} delay={i * 100}>
                <div className="group flex flex-col gap-3 p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/5 hover:bg-white transition-all duration-300">
                  <span className="text-3xl font-black text-blue-600/20 group-hover:text-blue-600/40 transition-colors duration-300">{v.num}</span>
                  <h3 className="font-bold text-gray-800 text-lg">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════
          TESTIMONIALS
      ══════════════════════════════════ */}
      <section className="bg-gray-50">
        <Reveal className="text-center pt-20 pb-6 px-6">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Student Reviews</p>
          <h2 className="text-3xl md:text-5xl font-black text-gray-800 tracking-tight">
            What Our <span className="text-blue-600">Clinet Say</span>
          </h2>
        </Reveal>
        <TestimonialSlider testimonials={testimonials} />
      </section>

      {/* ══════════════════════════════════
          FAQ
      ══════════════════════════════════ */}
      <section className="bg-white">
        <div className="w-11/12 max-w-6xl mx-auto px-4">
          <Reveal className="text-center pt-20 pb-6">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Got Questions?</p>
            <h2 className="text-3xl md:text-5xl font-black text-gray-800 tracking-tight">
              Frequently Asked <span className="text-blue-600">Questions</span>
            </h2>
          </Reveal>
        </div>
        <FAQ />
      </section>

      {/* ══════════════════════════════════
          CTA FOOTER BAND
      ══════════════════════════════════ */}
      <section className="py-20 bg-gray-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[140px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400 rounded-full blur-[100px] opacity-10 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Start Your Journey</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-5">
            Ready to <span className="text-blue-500">Get Started?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Join hundreds of students from Gilgit who have already transformed their lives with Marketix International.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-9 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1"
            >
              Contact Us <FaArrowRight size={13} />
            </Link>
            <Link
              href="/course"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm px-9 py-4 rounded-full transition-all duration-200"
            >
              Browse Courses
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}