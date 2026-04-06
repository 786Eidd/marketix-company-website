"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import Link from "next/link";
import {
  FaStar, FaArrowRight, FaClock, FaUsers, FaCheckCircle,
  FaCode, FaPaintBrush, FaGlobe, FaVideo,
  FaChevronDown, FaFire, FaMedal, FaLaptopCode,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import {
  SiHtml5, SiCss, SiTailwindcss, SiJavascript, SiReact,
  SiNodedotjs, SiExpress, SiMongodb, SiNpm,
} from "react-icons/si";

/* ─────────────────────────────────────────
   Scroll Reveal Hook
───────────────────────────────────────── */
function useReveal(threshold = 0.1) {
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
   Accordion Item
───────────────────────────────────────── */
function AccordionItem({ title, children }: { title: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border rounded-2xl overflow-hidden transition-all duration-300 ${open ? "border-blue-200 shadow-md shadow-blue-600/5" : "border-gray-100"}`}>
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-4 text-left bg-white hover:bg-gray-50 transition-colors duration-200"
      >
        <span className="font-bold text-gray-800 text-sm">{title}</span>
        <FaChevronDown
          size={13}
          className="text-blue-600 transition-transform duration-300 flex-shrink-0 ml-3"
          style={{ transform: open ? "rotate(180deg)" : "rotate(0)" }}
        />
      </button>
      <div
        className="overflow-hidden transition-all duration-300"
        style={{ maxHeight: open ? "500px" : "0px" }}
      >
        <div className="px-5 pb-5 text-gray-500 text-sm leading-relaxed bg-white border-t border-gray-50 pt-3">
          {children}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Tech Badge
───────────────────────────────────────── */
function TechBadge({ icon, label, color }: { icon: ReactNode; label: string; color: string }) {
  return (
    <div className={`inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1.5 rounded-full border ${color}`}>
      {icon}
      {label}
    </div>
  );
}

/* ─────────────────────────────────────────
   Types
───────────────────────────────────────── */
type TechItem = { icon: ReactNode; label: string; color: string };
type CurriculumSection = { title: string; topics: string[] };
type Course = {
  id: string;
  category: string;
  title: string;
  duration: string;
  level: string;
  badge?: string;
  description: string;
  icon: ReactNode;
  iconBg: string;
  accent: string;
  certificate: boolean;
  outcomes: string[];
  tech: TechItem[];
  curriculum: CurriculumSection[];
};

/* ─────────────────────────────────────────
   Course Data
───────────────────────────────────────── */
const courses: Course[] = [
  {
    id: "fullstack",
    category: "Development",
    title: "Full Stack Development",
    duration: "6 Months",
    level: "Beginner → Advanced",
    badge: "Most Popular",
    description:
      "The most complete web development program at Marketix International. Go from zero to a job-ready full stack developer — mastering both frontend interfaces and backend systems.",
    icon: <FaLaptopCode size={22} />,
    iconBg: "bg-blue-600",
    accent: "bg-gradient-to-r from-blue-600 to-blue-400",
    certificate: true,
    outcomes: [
      "Build pixel-perfect responsive UIs with HTML, CSS & Tailwind",
      "Write modern JavaScript and master React JS",
      "Create RESTful APIs with Node.js & Express.js",
      "Design and manage MongoDB databases",
      "Deploy full stack apps to the cloud",
    ],
    tech: [
      { icon: <SiHtml5 size={11} />, label: "HTML5", color: "bg-orange-50 text-orange-600 border-orange-100" },
      { icon: <SiCss size={11} />, label: "CSS3", color: "bg-blue-50 text-blue-600 border-blue-100" },
      { icon: <SiTailwindcss size={11} />, label: "Tailwind", color: "bg-cyan-50 text-cyan-600 border-cyan-100" },
      { icon: <SiJavascript size={11} />, label: "JavaScript", color: "bg-yellow-50 text-yellow-600 border-yellow-100" },
      { icon: <SiReact size={11} />, label: "React JS", color: "bg-sky-50 text-sky-600 border-sky-100" },
      { icon: <SiNodedotjs size={11} />, label: "Node JS", color: "bg-green-50 text-green-600 border-green-100" },
      { icon: <SiNpm size={11} />, label: "NPM", color: "bg-red-50 text-red-500 border-red-100" },
      { icon: <SiExpress size={11} />, label: "Express JS", color: "bg-gray-100 text-gray-600 border-gray-200" },
      { icon: <SiMongodb size={11} />, label: "MongoDB", color: "bg-emerald-50 text-emerald-600 border-emerald-100" },
    ],
    curriculum: [
      {
        title: "Month 1 – Frontend Foundations",
        topics: ["HTML5 structure & semantics", "CSS3 layouts, Flexbox & Grid", "Tailwind CSS utility classes", "Responsive design principles"],
      },
      {
        title: "Month 2 – JavaScript & Interactivity",
        topics: ["JS fundamentals: variables, loops, functions", "DOM manipulation & events", "ES6+ features: arrow fns, destructuring, async/await", "NPM & package management"],
      },
      {
        title: "Month 3 – React JS",
        topics: ["Components, props & state", "React Hooks (useState, useEffect, useContext)", "React Router & SPA architecture", "API calls with fetch & Axios"],
      },
      {
        title: "Month 4 – Backend with Node JS",
        topics: ["Node.js runtime & modules", "Building servers with HTTP module", "NPM ecosystem deep dive", "Environment variables & configs"],
      },
      {
        title: "Month 5 – Express JS & MongoDB",
        topics: ["Express routing, middleware & controllers", "MongoDB CRUD operations", "Mongoose schemas & models", "Authentication with JWT"],
      },
      {
        title: "Month 6 – Capstone Project & Deployment",
        topics: ["Full stack project planning & architecture", "Git & version control workflow", "Deployment on Vercel & Render", "Portfolio building & freelance readiness"],
      },
    ],
  },
  {
    id: "frontend",
    category: "Development",
    title: "Frontend Development",
    duration: "3 Months",
    level: "Beginner → Intermediate",
    badge: "In Demand",
    description:
      "Master the art of building beautiful, responsive web interfaces. Requires basic web knowledge. Dive deep into JavaScript and React to create modern, dynamic web experiences.",
    icon: <FaCode size={22} />,
    iconBg: "bg-indigo-600",
    accent: "bg-gradient-to-r from-indigo-600 to-blue-400",
    certificate: true,
    outcomes: [
      "Build dynamic UIs with JavaScript from scratch",
      "Create component-based apps with React JS",
      "Manage state and side effects with React Hooks",
      "Connect frontend to live APIs and backends",
      "Build and deploy a complete portfolio project",
    ],
    tech: [
      { icon: <SiJavascript size={11} />, label: "JavaScript", color: "bg-yellow-50 text-yellow-600 border-yellow-100" },
      { icon: <SiReact size={11} />, label: "React JS", color: "bg-sky-50 text-sky-600 border-sky-100" },
      { icon: <SiNpm size={11} />, label: "NPM", color: "bg-red-50 text-red-500 border-red-100" },
      { icon: <SiTailwindcss size={11} />, label: "Tailwind", color: "bg-cyan-50 text-cyan-600 border-cyan-100" },
    ],
    curriculum: [
      {
        title: "Month 1 – JavaScript Mastery",
        topics: ["JS fundamentals review & deep dive", "Arrays, objects & higher-order functions", "Asynchronous JS: Promises, async/await", "Fetch API & working with JSON data"],
      },
      {
        title: "Month 2 – React JS Core",
        topics: ["React setup, JSX & component architecture", "Props, state & event handling", "useState, useEffect & custom hooks", "React Router for multi-page apps"],
      },
      {
        title: "Month 3 – Advanced React & Portfolio",
        topics: ["Context API & global state management", "Connecting to REST APIs", "Performance optimization techniques", "Final project: full portfolio website"],
      },
    ],
  },
  {
    id: "basicweb",
    category: "Web Design",
    title: "Basic Web Course",
    duration: "3 Months",
    level: "Complete Beginner",
    description:
      "Your first step into the digital world. Learn the building blocks of every website on the internet — HTML structure, CSS styling, and Tailwind CSS for fast, beautiful designs.",
    icon: <FaGlobe size={22} />,
    iconBg: "bg-teal-600",
    accent: "bg-gradient-to-r from-teal-500 to-cyan-400",
    certificate: true,
    outcomes: [
      "Build structured web pages with HTML5",
      "Style layouts beautifully with CSS3",
      "Use Tailwind CSS to design fast and efficiently",
      "Create fully responsive, mobile-friendly sites",
      "Launch your own personal website",
    ],
    tech: [
      { icon: <SiHtml5 size={11} />, label: "HTML5", color: "bg-orange-50 text-orange-600 border-orange-100" },
      { icon: <SiCss size={11} />, label: "CSS3", color: "bg-blue-50 text-blue-600 border-blue-100" },
      { icon: <SiTailwindcss size={11} />, label: "Tailwind CSS", color: "bg-cyan-50 text-cyan-600 border-cyan-100" },
    ],
    curriculum: [
      {
        title: "Month 1 – HTML Fundamentals",
        topics: ["What is the web & how browsers work", "HTML tags, headings, paragraphs & links", "Images, lists, tables & forms", "Semantic HTML5 elements"],
      },
      {
        title: "Month 2 – CSS Styling",
        topics: ["Selectors, properties & the box model", "Flexbox for layouts", "CSS Grid for advanced layouts", "Colors, typography & transitions"],
      },
      {
        title: "Month 3 – Tailwind CSS & Launch",
        topics: ["Tailwind utility classes & configuration", "Building responsive layouts with Tailwind", "Dark mode & custom themes", "Final project: personal website"],
      },
    ],
  },
  {
    id: "videoediting",
    category: "Creative Media",
    title: "Video Editing",
    duration: "Flexible",
    level: "All Levels",
    badge: "Creative",
    description:
      "Become a professional video editor ready for the freelance market. From social media reels to cinematic wedding films — master every format and the industry's most in-demand tools.",
    icon: <FaVideo size={22} />,
    iconBg: "bg-rose-600",
    accent: "bg-gradient-to-r from-rose-600 to-orange-400",
    certificate: true,
    outcomes: [
      "Edit social media videos & viral shorts",
      "Produce cinematic wedding films",
      "Create high-converting advertisement videos",
      "Edit long-form YouTube content professionally",
      "Master color grading, transitions & audio sync",
    ],
    tech: [
      { icon: <span className="text-[10px] font-black">CC</span>, label: "CapCut Pro", color: "bg-gray-900 text-white border-gray-800" },
      { icon: <span className="text-[10px] font-black">Pr</span>, label: "Adobe Premiere Pro", color: "bg-purple-50 text-purple-700 border-purple-100" },
      { icon: <span className="text-[10px] font-black">F</span>, label: "Filmora", color: "bg-green-50 text-green-700 border-green-100" },
      { icon: <FaPaintBrush size={10} />, label: "Canva", color: "bg-blue-50 text-blue-600 border-blue-100" },
    ],
    curriculum: [
      {
        title: "Module 1 – Social Media Videos",
        topics: ["Instagram Reels & TikTok format", "Trending transitions & effects", "Caption & subtitle styling", "Audio sync & music licensing"],
      },
      {
        title: "Module 2 – Wedding Cinematography",
        topics: ["Storytelling & narrative structure", "Cinematic color grading techniques", "Highlight reel editing", "Multi-cam editing workflow"],
      },
      {
        title: "Module 3 – Advertisement & Promo Videos",
        topics: ["Ad structure: hook, body, CTA", "Motion graphics & text animations", "Brand kit integration", "Client brief to final delivery"],
      },
      {
        title: "Module 4 – Shorts & YouTube",
        topics: ["YouTube chapter & timeline editing", "Shorts optimization for algorithm", "Thumbnail design in Canva", "Export settings for every platform"],
      },
    ],
  },
];

const categories = ["All", "Development", "Web Design", "Creative Media"];

/* ─────────────────────────────────────────
   Course Card
───────────────────────────────────────── */
function CourseCard({ course, index }: { course: Course; index: number }) {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      id={course.id}
      style={{
        transitionDelay: `${index * 100}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(36px)",
        transition: "opacity 0.65s ease, transform 0.65s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-600/10 hover:-translate-y-2 transition-all duration-300"
    >
      {/* Top color band */}
      <div className={`h-2 w-full ${course.accent}`} />

      {/* Badge */}
      {course.badge && (
        <div className="absolute top-5 right-5 z-10">
          <span className="inline-flex items-center gap-1 bg-blue-600 text-white text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full shadow-lg">
            <FaFire size={8} /> {course.badge}
          </span>
        </div>
      )}

      <div className="p-7">
        {/* Icon + title */}
        <div className="flex items-start gap-4 mb-4">
          <div
            className={`w-14 h-14 rounded-2xl flex items-center justify-center text-white flex-shrink-0 transition-all duration-300 shadow-lg ${course.iconBg}`}
            style={{ transform: hovered ? "scale(1.1) rotate(-5deg)" : "scale(1) rotate(0)" }}
          >
            {course.icon}
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-1">{course.category}</p>
            <h3 className="text-xl font-black text-gray-800 leading-tight tracking-tight">{course.title}</h3>
          </div>
        </div>

        {/* Meta pills */}
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="inline-flex items-center gap-1.5 bg-blue-50 text-blue-700 border border-blue-100 text-xs font-semibold px-3 py-1.5 rounded-full">
            <FaClock size={10} /> {course.duration}
          </span>
          <span className="inline-flex items-center gap-1.5 bg-gray-50 text-gray-600 border border-gray-100 text-xs font-semibold px-3 py-1.5 rounded-full">
            <FaUsers size={10} /> {course.level}
          </span>
          {course.certificate && (
            <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 border border-green-100 text-xs font-semibold px-3 py-1.5 rounded-full">
              <FaMedal size={10} /> Certificate
            </span>
          )}
        </div>

        <p className="text-gray-500 text-sm leading-relaxed mb-5">{course.description}</p>

        {/* Outcomes */}
        <div className="mb-5">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">What You'll Learn</p>
          <ul className="space-y-2">
            {course.outcomes.map((o, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-gray-600">
                <FaCheckCircle
                  className="text-blue-500 flex-shrink-0 mt-0.5 transition-all duration-300"
                  style={{ opacity: hovered ? 1 : 0.5, transitionDelay: `${i * 40}ms` }}
                  size={12}
                />
                {o}
              </li>
            ))}
          </ul>
        </div>

        {/* Tech stack */}
        <div className="mb-6">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Tech / Tools</p>
          <div className="flex flex-wrap gap-2">
            {course.tech.map((t, i) => (
              <TechBadge key={i} icon={t.icon} label={t.label} color={t.color} />
            ))}
          </div>
        </div>

        {/* Curriculum */}
        <div className="mb-6 space-y-2">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Curriculum</p>
          {course.curriculum.map((c, i) => (
            <AccordionItem key={i} title={c.title}>
              <ul className="space-y-1.5">
                {c.topics.map((t, j) => (
                  <li key={j} className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 flex-shrink-0" />
                    {t}
                  </li>
                ))}
              </ul>
            </AccordionItem>
          ))}
        </div>

        {/* CTA */}
        <Link
          href="/contact"
          className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-6 py-3.5 rounded-2xl transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5"
        >
          Enroll Now <FaArrowRight size={12} />
        </Link>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function CoursesPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered = activeFilter === "All"
    ? courses
    : courses.filter((c) => c.category === activeFilter);

  return (
    <main className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden h-[520px] flex items-center">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />
        <div className="absolute top-10 right-1/4 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[130px] opacity-20 z-10 pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-[300px] h-[300px] bg-indigo-500 rounded-full blur-[110px] opacity-10 z-10 pointer-events-none" />
        <div
          className="absolute inset-0 z-10 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative z-20 w-10/12 m-auto">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 border border-blue-500/30 bg-blue-500/10 px-4 py-2 rounded-full mb-5">
            <FaStar size={9} /> Build Real-World Skills
          </span>
          <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-5">
            Our <span className="text-blue-500">Courses</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl leading-relaxed mb-8">
            From complete beginners to aspiring professionals — a program tailored for every stage of your digital journey.
          </p>
          {/* Quick jump links */}
          <div className="flex flex-wrap gap-3">
            {courses.map((c) => (
              <a
                key={c.id}
                href={`#${c.id}`}
                className="inline-flex items-center gap-1.5 bg-white/10 hover:bg-blue-600 border border-white/20 hover:border-blue-600 text-white text-xs font-semibold px-4 py-2 rounded-full transition-all duration-200"
              >
                {c.title}
              </a>
            ))}
          </div>
        </div>
        <div className="absolute bottom-0 left-0 w-full z-20 overflow-hidden leading-[0]">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-14 fill-white">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <section className="py-14 bg-white border-b border-gray-100">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { value: "4", label: "Courses Available" },
            { value: "500+", label: "Project Done" },
            { value: "100%", label: "Satisfaction Rate" },
            { value: "Certificate", label: "On Completion" },
          ].map((s, i) => (
            <Reveal key={i} delay={i * 80} className="flex flex-col items-center text-center">
              <p className="text-3xl font-black text-blue-600 tracking-tight">{s.value}</p>
              <p className="text-gray-500 text-sm font-medium mt-1">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Sticky Filter ── */}
      <section className="py-8 bg-gray-50/90 border-b border-gray-100 sticky top-0 z-30 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto px-6 flex flex-wrap items-center justify-between gap-4">
          <p className="text-sm font-bold text-gray-700">
            Showing <span className="text-blue-600">{filtered.length}</span> course{filtered.length !== 1 ? "s" : ""}
          </p>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className="text-xs font-bold px-5 py-2.5 rounded-full border transition-all duration-200"
                style={{
                  background: activeFilter === cat ? "#2563eb" : "white",
                  color: activeFilter === cat ? "white" : "#6b7280",
                  borderColor: activeFilter === cat ? "#2563eb" : "#e5e7eb",
                  transform: activeFilter === cat ? "scale(1.05)" : "scale(1)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Courses Grid ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {filtered.map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Why Choose Us ── */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Why Marketix International</p>
            <h2 className="text-4xl font-black text-gray-800 tracking-tight">
              Learning That <span className="text-blue-600">Actually Works</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { num: "01", title: "Hands-On Projects", desc: "Every course includes real projects you can add to your freelance portfolio the day you finish." },
              { num: "02", title: "Expert Instructors", desc: "Learn from practicing professionals who work with real clients — not just theoretical teachers." },
              { num: "03", title: "Community Support", desc: "Join a network of students and alumni who collaborate, refer each other, and grow together." },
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
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Don't Wait</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-5">
            Ready to <span className="text-blue-500">Enroll?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Take the first step towards a digital career. Our team is ready to help you pick the right course.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-9 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1"
            >
              Get In Touch <FaArrowRight size={13} />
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