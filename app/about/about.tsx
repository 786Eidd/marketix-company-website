"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import teamImg from "@/app/assets/about/teamImg.png";
import {
  FaArrowRight, FaStar, FaLightbulb, FaBullseye, FaRocket,
  FaCheckCircle, FaUsers, FaMapMarkerAlt, FaPhone, FaEnvelope,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";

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

/* ─────────────────────────────────────────
   Reveal Wrapper
───────────────────────────────────────── */
function Reveal({
  children, delay = 0, className = "", direction = "up",
}: {
  children: ReactNode; delay?: number; className?: string; direction?: "up" | "left" | "right";
}) {
  const { ref, visible } = useReveal();
  const translate =
    direction === "left" ? "translateX(-28px)" :
    direction === "right" ? "translateX(28px)" :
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
   Animated Counter
───────────────────────────────────────── */
function CountUp({ target, suffix, start }: { target: number; suffix: string; start: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let startTime: number | null = null;
    const duration = 1600;
    const step = (ts: number) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      setCount(Math.floor(progress * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, start]);
  return <>{start ? count : 0}{suffix}</>;
}

/* ─────────────────────────────────────────
   Stat Card
───────────────────────────────────────── */
function StatCard({ stat, index }: {
  stat: { icon: ReactNode; value: string; label: string }; index: number;
}) {
  const { ref, visible } = useReveal(0.3);
  const numericVal = parseInt(stat.value.replace(/\D/g, ""));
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
      <p className="text-4xl font-black text-blue-600 tracking-tight">
        <CountUp target={numericVal} suffix={suffix} start={visible} />
      </p>
      <p className="text-gray-500 text-sm font-medium mt-1">{stat.label}</p>
    </div>
  );
}

/* ─────────────────────────────────────────
   VMG Card (Vision / Mission / Goal)
───────────────────────────────────────── */
function VMGCard({
  icon, title, points, color, index,
}: {
  icon: ReactNode; title: string; points: string[]; color: string; index: number;
}) {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${index * 120}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(32px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-white rounded-3xl border border-gray-100 p-7 shadow-sm hover:shadow-2xl hover:shadow-blue-600/10 hover:-translate-y-2 transition-all duration-300 group"
    >
      <div
        className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-white transition-all duration-300 ${color}`}
        style={{ transform: hovered ? "scale(1.1) rotate(-4deg)" : "scale(1) rotate(0)" }}
      >
        {icon}
      </div>
      <h3 className="text-xl font-black text-gray-800 mb-4 tracking-tight">{title}</h3>
      <ul className="space-y-2.5">
        {points.map((p, i) => (
          <li key={i} className="flex items-start gap-2.5 text-gray-500 text-sm leading-relaxed">
            <FaCheckCircle
              className="text-blue-500 mt-0.5 flex-shrink-0 transition-all duration-300"
              style={{ opacity: hovered ? 1 : 0.5, transform: hovered ? "scale(1.1)" : "scale(1)", transitionDelay: `${i * 50}ms` }}
              size={13}
            />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const stats = [
  { icon: <FaUsers size={20} />, value: "500+", label: "Project Done" },
  { icon: <FaStar size={20} />, value: "20+", label: "Courses Offered" },
  { icon: <FaRocket size={20} />, value: "100%", label: "Satisfaction Rate" },
  { icon: <FaMapMarkerAlt size={20} />, value: "2+", label: "Years Running" },
];

const vmgData = [
  {
    icon: <FaLightbulb size={22} />,
    title: "Our Vision",
    color: "bg-blue-600",
    points: [
      "Empower every individual in Gilgit with world-class digital skills.",
      "Bridge the gap between local talent and global opportunities.",
      "Build a self-sustaining freelance economy in Gilgit-Baltistan.",
      "Make technology education accessible to all, regardless of background.",
    ],
  },
  {
    icon: <FaBullseye size={22} />,
    title: "Our Mission",
    color: "bg-indigo-600",
    points: [
      "Deliver top-tier training in bookkeeping, graphic design, and more.",
      "Pair hands-on learning with real freelance project experience.",
      "Foster a supportive community of skilled, collaborative professionals.",
      "Provide tailored solutions that help individuals thrive in digital markets.",
    ],
  },
  {
    icon: <FaRocket size={22} />,
    title: "Our Goals",
    color: "bg-blue-500",
    points: [
      "Train 1,000+ freelancers from Gilgit by 2026.",
      "Launch advanced diploma programs in AI and digital marketing.",
      "Partner with international platforms to create job pipelines.",
      "Establish Marketix International as the leading tech hub in the region.",
    ],
  },
];

const values = [
  { num: "01", title: "Innovation", desc: "We stay ahead of digital trends, continuously updating our curriculum and methods to reflect the real world." },
  { num: "02", title: "Community", desc: "We build more than skills — we build a network. Every student becomes part of a supportive, collaborative ecosystem." },
  { num: "03", title: "Excellence", desc: "We never settle for average. Every course, every mentorship session, every deliverable is built to the highest standard." },
];

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden h-[520px] flex items-center">
        <Image src={teamImg} alt="About Marketix International" fill priority className="object-cover" />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-800/75 to-gray-900/55 z-10" />

        {/* Grid texture */}
        <div
          className="absolute inset-0 z-10 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Glow */}
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[130px] opacity-20 z-10 pointer-events-none" />

        <div className="relative z-20 w-10/12 m-auto">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 border border-blue-500/30 bg-blue-500/10 px-4 py-2 rounded-full mb-5">
            <FaStar size={9} /> Who We Are
          </span>
          <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-5">
            About <span className="text-blue-500">Marketix International</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl leading-relaxed">
            A Marketix International and learning hub rooted in Gilgit — empowering the next generation of freelancers and tech professionals.
          </p>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 w-full z-20 overflow-hidden leading-[0]">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-14 fill-white">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-10">
          {stats.map((s, i) => <StatCard key={s.label} stat={s} index={i} />)}
        </div>
      </section>

      {/* ── Who We Are ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Text */}
            <div>
              <Reveal direction="left">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Our Story</p>
                <h2 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tight mb-6 leading-[1.1]">
                  Marketix International<br />
                  <span className="text-blue-600">in Gilgit</span>
                </h2>
              </Reveal>
              <Reveal delay={100} direction="left">
                <p className="text-gray-500 leading-relaxed mb-4">
                  Marketix International is a start-up tech company in the Gilgit District. Standing on the notion of digital skills as an academic initiative, we offer short courses and diploma programs designed to create real-world ready professionals.
                </p>
              </Reveal>
              <Reveal delay={180} direction="left">
                <p className="text-gray-500 leading-relaxed mb-4">
                  We are dedicated to equipping individuals and organizations with the vital freelancing skills necessary to thrive in the modern digital landscape. Founded on principles of innovation, excellence, and community, we provide top-tier training in bookkeeping, graphic design, and more.
                </p>
              </Reveal>
              <Reveal delay={240} direction="left">
                <p className="text-gray-500 leading-relaxed mb-6">
                  Our team of experienced professionals understands the unique needs of our clients — offering tailored solutions that help them navigate complexity, seize opportunities, and excel in their careers.
                </p>
              </Reveal>
              <Reveal delay={300} direction="left">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-8 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1"
                >
                  Get In Touch <FaArrowRight size={12} />
                </Link>
              </Reveal>
            </div>

            {/* Images */}
            <Reveal direction="right" delay={100}>
              <div className="grid grid-cols-2 gap-4 h-[420px]">
                <div className="relative rounded-3xl overflow-hidden row-span-2 border border-gray-100 shadow-lg">
                  <Image src={teamImg} alt="Marketix International team" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                  <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-gray-900/60 to-transparent" />
                </div>
                <div className="relative rounded-3xl overflow-hidden border border-gray-100 shadow-lg">
                  <Image src={teamImg} alt="Marketix International campus" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="relative rounded-3xl overflow-hidden border border-gray-100 shadow-lg">
                  <Image src={teamImg} alt="Marketix International training" fill className="object-cover hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-blue-600/20" />
                </div>
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ── Vision Mission Goals ── */}
      <section className="py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">What Drives Us</p>
            <h2 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tight">
              Vision, Mission &amp; <span className="text-blue-600">Goals</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {vmgData.map((item, i) => (
              <VMGCard key={item.title} {...item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Values strip ── */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Our Core Values</p>
            <h2 className="text-4xl font-black text-gray-800 tracking-tight">
              What We Stand For
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {values.map((v, i) => (
              <Reveal key={v.num} delay={i * 100}>
                <div className="group flex flex-col gap-3 p-6 bg-white rounded-2xl border border-gray-100 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/5 transition-all duration-300">
                  <span className="text-3xl font-black text-blue-600/20 group-hover:text-blue-600/40 transition-colors duration-300">{v.num}</span>
                  <h3 className="font-bold text-gray-800 text-lg">{v.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── Map ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Find Us</p>
            <h2 className="text-4xl font-black text-gray-800 tracking-tight mb-2">
              Visit <span className="text-blue-600">Our Campus</span>
            </h2>
            <p className="text-gray-500 text-base">Ali Business Complex, 3rd Floor, Office No. 5, Zulfiqarabad, Jutail, Gilgit</p>
          </Reveal>

          {/* Contact pills */}
          <Reveal delay={100}>
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              {[
                { icon: <FaMapMarkerAlt size={13} />, text: "Gilgit , Pakistan" },
                { icon: <FaPhone size={13} />, text: "+92 3172982093" },
                { icon: <FaEnvelope size={13} />, text: "markertixinternational@gmail.com" },
              ].map((c, i) => (
                <div key={i} className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 border border-blue-100 px-5 py-2.5 rounded-full text-sm font-semibold">
                  {c.icon} {c.text}
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="rounded-3xl overflow-hidden border border-gray-100 shadow-lg shadow-blue-600/5">
              <iframe
                className="w-full h-96"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1119.2950351033119!2d74.35542662615921!3d35.9151042980675!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e649e3642543b1%3A0x40fd0ca3ca17282b!2sGilgit!5e0!3m2!1sen!2s!4v1773793267224!5m2!1sen!2s"
                loading="lazy"
                style={{ border: 0 }}
                allowFullScreen
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-gray-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[140px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400 rounded-full blur-[100px] opacity-10 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Start Your Journey</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-5">
            Ready to <span className="text-blue-500">Join Us?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Take the next step in your professional journey. Together, we can achieve excellence and strategic success in the digital world.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-9 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1"
            >
              Enroll Now <FaArrowRight size={13} />
            </Link>
            <Link
              href="/team"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm px-9 py-4 rounded-full transition-all duration-200"
            >
              Meet Our Team <FiArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}