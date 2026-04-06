"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import teamImg from "@/app/assets/about/teamImg.png";
import {
  FaStar, FaQuoteLeft, FaArrowRight, FaArrowLeft,
  FaUsers, FaAward, FaThumbsUp, FaGlobe,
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
   CountUp
───────────────────────────────────────── */
function CountUp({ target, suffix, start }: { target: number; suffix: string; start: boolean }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!start) return;
    let t: number | null = null;
    const dur = 1600;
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

/* ─────────────────────────────────────────
   StatCard
───────────────────────────────────────── */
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
      <p className="text-4xl font-black text-blue-600 tracking-tight">
        <CountUp target={num} suffix={suffix} start={visible} />
      </p>
      <p className="text-gray-500 text-sm font-medium mt-1">{stat.label}</p>
    </div>
  );
}

/* ─────────────────────────────────────────
   StarRating
───────────────────────────────────────── */
function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map((s) => (
        <FaStar
          key={s}
          size={13}
          className={s <= rating ? "text-yellow-400" : "text-gray-200"}
        />
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const stats = [
  { icon: <FaUsers size={20} />, value: "500+", label: "Happy Students" },
  { icon: <FaStar size={20} />, value: "4.9", label: "Average Rating" },
  { icon: <FaAward size={20} />, value: "98%", label: "Completion Rate" },
  { icon: <FaThumbsUp size={20} />, value: "95%", label: "Would Recommend" },
];

const testimonials = [
  {
    name: "Ayesha Noor",
    role: "Graphic Designer",
    course: "Graphic Design Diploma",
    rating: 5,
    text: "Marketix International completely transformed my career. Before joining, I had no idea how to use design tools professionally. Within 3 months I landed my first international client on Fiverr. The mentors here are incredibly patient and knowledgeable.",
    initials: "AN",
    color: "bg-blue-100 text-blue-700",
    featured: true,
  },
  {
    name: "Imran Hussain",
    role: "Freelance Bookkeeper",
    course: "Bookkeeping & Accounting",
    rating: 5,
    text: "I was a school teacher looking for a second income. The bookkeeping course gave me the confidence and skills to start freelancing on Upwork. I now earn more from freelancing than my teaching salary. Life-changing!",
    initials: "IH",
    color: "bg-indigo-100 text-indigo-700",
    featured: false,
  },
  {
    name: "Zara Bibi",
    role: "Social Media Manager",
    course: "Digital Marketing",
    rating: 5,
    text: "The course structure is practical, not just theoretical. We worked on real client projects from week two. My instructor was always available even after class hours. I highly recommend Marketix International to anyone in Gilgit.",
    initials: "ZB",
    color: "bg-sky-100 text-sky-700",
    featured: false,
  },
  {
    name: "Fawad Khan",
    role: "Python Developer",
    course: "Programming Fundamentals",
    rating: 5,
    text: "Coming from a remote area like Gilgit, I never thought I'd be writing code for international clients. Marketix International proved me wrong. The environment is encouraging and the community keeps you accountable.",
    initials: "FK",
    color: "bg-blue-100 text-blue-700",
    featured: true,
  },
  {
    name: "Sana Ul Haq",
    role: "Content Creator",
    course: "Video Editing & Content",
    rating: 4,
    text: "Excellent course with a very supportive instructor team. I especially loved the live project sessions where we edited real footage. The certificate I received opened doors I didn't even know existed.",
    initials: "SH",
    color: "bg-indigo-100 text-indigo-700",
    featured: false,
  },
  {
    name: "Tariq Mehmood",
    role: "UI/UX Designer",
    course: "Graphic Design Diploma",
    rating: 5,
    text: "The graphic design diploma is world-class for the price. I learned Figma, Adobe XD, and branding from scratch. Within two months of graduating I had a full design portfolio and three clients. Best investment I've made.",
    initials: "TM",
    color: "bg-sky-100 text-sky-700",
    featured: false,
  },
  {
    name: "Nasreen Akhtar",
    role: "Remote Accountant",
    course: "Bookkeeping & Accounting",
    rating: 5,
    text: "As a housewife, I needed flexibility. Marketix International gave me that — I could attend evening sessions and still manage home. Now I work remotely for a UK-based firm. My family is proud and so am I.",
    initials: "NA",
    color: "bg-blue-100 text-blue-700",
    featured: false,
  },
  {
    name: "Bilal Rehman",
    role: "Freelance Developer",
    course: "Web Development",
    rating: 5,
    text: "I had tried online courses before but nothing stuck until I joined Marketix International. The in-person accountability, the peer group, and the real project work made everything click. Now I'm fully employed remotely.",
    initials: "BR",
    color: "bg-indigo-100 text-indigo-700",
    featured: true,
  },
];

const categories = ["All", "Graphic Design", "Bookkeeping", "Digital Marketing", "Programming", "Video Editing", "Web Development"];

const courseMap: Record<string, string> = {
  "All": "",
  "Graphic Design": "Graphic Design Diploma",
  "Bookkeeping": "Bookkeeping & Accounting",
  "Digital Marketing": "Digital Marketing",
  "Programming": "Programming Fundamentals",
  "Video Editing": "Video Editing & Content",
  "Web Development": "Web Development",
};

/* ─────────────────────────────────────────
   Testimonial Card
───────────────────────────────────────── */
function TestimonialCard({ t, index }: { t: typeof testimonials[0]; index: number }) {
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
      className={`relative bg-white rounded-3xl border p-6 shadow-sm flex flex-col gap-4 transition-all duration-300 ${
        hovered ? "shadow-2xl shadow-blue-600/10 -translate-y-2 border-blue-100" : "border-gray-100"
      } ${t.featured ? "ring-2 ring-blue-600/20" : ""}`}
    >
      {t.featured && (
        <span className="absolute -top-3 left-6 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
          Featured
        </span>
      )}

      {/* Quote icon */}
      <div
        className="w-10 h-10 rounded-xl bg-blue-50 border border-blue-100 text-blue-400 flex items-center justify-center transition-all duration-300"
        style={{ transform: hovered ? "scale(1.1) rotate(-6deg)" : "scale(1) rotate(0)" }}
      >
        <FaQuoteLeft size={14} />
      </div>

      <p className="text-gray-600 text-sm leading-relaxed flex-1">"{t.text}"</p>

      <div className="flex items-center gap-3 pt-2 border-t border-gray-50">
        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 ${t.color}`}>
          {t.initials}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-gray-800 text-sm leading-tight">{t.name}</p>
          <p className="text-blue-600 text-xs font-semibold">{t.role}</p>
        </div>
        <StarRating rating={t.rating} />
      </div>

      <div className="flex items-center gap-1.5">
        <span className="text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-1 rounded-full">
          {t.course}
        </span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Featured Carousel
───────────────────────────────────────── */
function FeaturedCarousel() {
  const featured = testimonials.filter((t) => t.featured);
  const [active, setActive] = useState(0);
  const [animating, setAnimating] = useState(false);

  const go = (dir: 1 | -1) => {
    if (animating) return;
    setAnimating(true);
    setTimeout(() => {
      setActive((p) => (p + dir + featured.length) % featured.length);
      setAnimating(false);
    }, 300);
  };

  const t = featured[active];

  return (
    <div className="relative bg-gradient-to-br from-blue-600 to-blue-700 rounded-3xl p-8 md:p-12 overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-[100px] opacity-10 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-48 h-48 bg-blue-400 rounded-full blur-[80px] opacity-20 pointer-events-none" />

      {/* Grid texture */}
      <div
        className="absolute inset-0 opacity-[0.05] pointer-events-none"
        style={{
          backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative z-10">
        <div
          style={{
            opacity: animating ? 0 : 1,
            transform: animating ? "translateY(12px)" : "translateY(0)",
            transition: "opacity 0.3s ease, transform 0.3s ease",
          }}
        >
          <FaQuoteLeft size={36} className="text-white/20 mb-6" />
          <p className="text-white text-lg md:text-2xl font-medium leading-relaxed mb-8 max-w-3xl">
            "{t.text}"
          </p>
          <div className="flex items-center gap-4">
            <div className={`w-14 h-14 rounded-full flex items-center justify-center font-black text-lg flex-shrink-0 bg-white/20 text-white`}>
              {t.initials}
            </div>
            <div>
              <p className="text-white font-black text-lg">{t.name}</p>
              <p className="text-blue-200 font-semibold text-sm">{t.role} · {t.course}</p>
              <div className="mt-1.5 flex gap-1">
                {[1,2,3,4,5].map((s) => (
                  <FaStar key={s} size={13} className={s <= t.rating ? "text-yellow-300" : "text-white/20"} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mt-8">
          <button
            onClick={() => go(-1)}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-all duration-200 hover:scale-110"
          >
            <FaArrowLeft size={13} />
          </button>
          <div className="flex gap-2">
            {featured.map((_, i) => (
              <button
                key={i}
                onClick={() => { if (!animating) { setAnimating(true); setTimeout(() => { setActive(i); setAnimating(false); }, 300); } }}
                className={`rounded-full transition-all duration-300 ${i === active ? "w-6 h-2.5 bg-white" : "w-2.5 h-2.5 bg-white/30 hover:bg-white/60"}`}
              />
            ))}
          </div>
          <button
            onClick={() => go(1)}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 border border-white/20 text-white flex items-center justify-center transition-all duration-200 hover:scale-110"
          >
            <FaArrowRight size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function page() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [visibleCount, setVisibleCount] = useState(6);

  const filtered = activeCategory === "All"
    ? testimonials
    : testimonials.filter((t) => t.course === courseMap[activeCategory]);

  const shown = filtered.slice(0, visibleCount);

  return (
    <main className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden h-[520px] flex items-center">
        <Image src={teamImg} alt="Testimonials" fill priority className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-800/75 to-gray-900/55 z-10" />
        <div
          className="absolute inset-0 z-10 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[130px] opacity-20 z-10 pointer-events-none" />

        <div className="relative z-20 w-10/12 m-auto">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 border border-blue-500/30 bg-blue-500/10 px-4 py-2 rounded-full mb-5">
            <FaStar size={9} /> Real Stories, Real Impact
          </span>
          <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-5">
            What Our <span className="text-blue-500">Clinet Say</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl leading-relaxed">
            Hundreds of students from Gilgit have transformed their careers through Marketix International. Here are their stories.
          </p>
        </div>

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

      {/* ── Featured Carousel ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Featured Reviews</p>
            <h2 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tight">
              Student <span className="text-blue-600">Highlights</span>
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <FeaturedCarousel />
          </Reveal>
        </div>
      </section>

      {/* ── Filter + Grid ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">All Reviews</p>
            <h2 className="text-4xl font-black text-gray-800 tracking-tight">
              Every Voice <span className="text-blue-600">Matters</span>
            </h2>
          </Reveal>

          {/* Category Filter */}
          <Reveal delay={80}>
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => { setActiveCategory(cat); setVisibleCount(6); }}
                  className={`text-xs font-bold px-4 py-2 rounded-full border transition-all duration-200 ${
                    activeCategory === cat
                      ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-600/20"
                      : "bg-white text-gray-600 border-gray-200 hover:border-blue-300 hover:text-blue-600"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          {/* Grid */}
          {shown.length === 0 ? (
            <div className="text-center py-20 text-gray-400 text-sm">No testimonials in this category yet.</div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {shown.map((t, i) => (
                <TestimonialCard key={t.name} t={t} index={i} />
              ))}
            </div>
          )}

          {/* Load More */}
          {visibleCount < filtered.length && (
            <Reveal className="text-center mt-12">
              <button
                onClick={() => setVisibleCount((v) => v + 3)}
                className="inline-flex items-center gap-2 bg-blue-50 hover:bg-blue-600 text-blue-600 hover:text-white font-bold text-sm px-8 py-4 rounded-full border border-blue-200 hover:border-blue-600 transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/20"
              >
                Load More Reviews <FaArrowRight size={12} />
              </button>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── Values strip ── */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Real Results", desc: "Every testimonial represents a genuine career change — from learning to earning, right here in Gilgit." },
              { num: "02", title: "Peer Community", desc: "Our students don't just learn from instructors — they grow together, supporting each other long after graduation." },
              { num: "03", title: "Proven Methods", desc: "Our curriculum is built on real freelance market data. What we teach, clients actually pay for." },
            ].map((v, i) => (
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

      {/* ── CTA ── */}
      <section className="py-20 bg-gray-800 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600 rounded-full blur-[140px] opacity-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-400 rounded-full blur-[100px] opacity-10 pointer-events-none" />
        <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Your Story Starts Here</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-5">
            Ready to Write Your <span className="text-blue-500">Success Story?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Join hundreds of students from Gilgit who have already transformed their lives. Your journey starts with one step.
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