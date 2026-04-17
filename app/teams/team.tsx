"use client";

import { useEffect, useRef, useState, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import teamImg from "@/app/assets/about/teamImg.png";
import {
  FaLinkedinIn, FaTwitter, FaGithub,
  FaArrowRight, FaStar, FaUsers, FaAward, FaGlobe,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import Rohail from  '@/app/assets/team/rohail.jpeg'
import Alizain from  '@/app/assets/team/Alizain.jpeg'

/* ─────────────────────────────────────────
   Data
───────────────────────────────────────── */
const teamMembers = [
  {
    name: "Rohail Rahmat",
    role: "Python  Developer",
    image: Rohail,
    bio: "Crafting pixel-perfect UIs with React and Next.js. Obsessed with performance and user experience.",
    skills: ["React", "Next.js", "Tailwind"],
    linkedin: "#", twitter: "#", github: "#",
  },
  {
    name: "Hasnain Khushi",
    role: "Backend Developer",
    image: Rohail,
    bio: "Building scalable APIs and server architectures that handle millions of requests without breaking a sweat.",
    skills: ["Node.js", "TypeScript" , "Next JS"],
    linkedin: "#", twitter: "#", github: "#",
  },
  {
    name: "Ali zain",
    role: "Video Editor",
    image: Alizain,
    bio: "Turning complex problems into elegant, intuitive designs. Every pixel has a purpose.",
    skills: ["Figma", "Framer", "Prototyping"],
    linkedin: "#", twitter: "#", github: "#",
  },
  {
    name: "Hassan Ali",
    role: "Project Manager",
    image: Rohail,
    bio: "Keeping projects on track, clients happy, and the team energized. Delivery is never optional.",
    skills: ["Agile", "Scrum", "Jira"],
    linkedin: "#", twitter: "#", github: "#",
  },
  {
    name: "Zain Malik",
    role: "DevOps Engineer",
    image: Rohail,
    bio: "Automating everything from CI/CD pipelines to cloud infrastructure. If it can be scripted, it will be.",
    skills: ["AWS", "Docker", "Kubernetes"],
    linkedin: "#", twitter: "#", github: "#",
  },
  {
    name: "Bilal Ahmed",
    role: "QA Engineer",
    image: Rohail,
    bio: "Finding bugs before users do. Every release is thoroughly tested, validated, and battle-hardened.",
    skills: ["Selenium", "Cypress", "Jest"],
    linkedin: "#", twitter: "#", github: "#",
  },
  {
    name: "Saad Khan",
    role: "Mobile Developer",
    image: Rohail,
    bio: "Building smooth, native-feeling mobile apps for iOS and Android that users actually enjoy.",
    skills: ["React Native", "Flutter", "Swift"],
    linkedin: "#", twitter: "#", github: "#",
  },
  {
    name: "Omar Farooq",
    role: "AI Engineer",
    image: Rohail,
    bio: "Integrating intelligence into every product. From LLMs to automation, making AI work for real business.",
    skills: ["Python", "LangChain", "OpenAI"],
    linkedin: "#", twitter: "#", github: "#",
  },
];

const stats = [
  { icon: <FaUsers size={20} />, value: "40+", label: "Team Members" },
  { icon: <FaStar size={20} />, value: "150+", label: "Projects Delivered" },
  { icon: <FaAward size={20} />, value: "98%", label: "Client Satisfaction" },
  { icon: <FaGlobe size={20} />, value: "5+", label: "Years of Excellence" },
];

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
   Reveal Wrapper Component
───────────────────────────────────────── */
function Reveal({ children, delay = 0, className = "" }: { children: ReactNode; delay?: number; className?: string }) {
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
function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const { ref, visible } = useReveal(0.3);
  const numericVal = parseInt(stat.value.replace(/\D/g, ""));
  const suffix = stat.value.replace(/[0-9]/g, "");
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${index * 100}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(20px)",
        transition: "opacity 0.55s ease, transform 0.55s ease",
      }}
      className="flex flex-col items-center text-center"
    >
      <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center mb-3 border border-blue-100">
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
   Team Card
───────────────────────────────────────── */
function TeamCard({ member, index }: { member: typeof teamMembers[0]; index: number }) {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(false);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${index * 65}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0px)" : "translateY(32px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-white rounded-3xl border border-gray-100 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-blue-600/10 hover:-translate-y-2 transition-all duration-300"
    >
      {/* Photo */}
      <div className="relative h-64 overflow-hidden bg-gray-100">
        <Image
          src={member.image}
          alt={member.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Dark hover overlay */}
        <div
          className="absolute inset-0 bg-gray-900 transition-opacity duration-300"
          style={{ opacity: hovered ? 0.65 : 0 }}
        />

        {/* Social icons */}
        <div
          className="absolute inset-0 flex items-center justify-center gap-3 transition-all duration-300"
          style={{ opacity: hovered ? 1 : 0, transform: hovered ? "translateY(0px)" : "translateY(14px" }}
        >
          {[
            { icon: <FaLinkedinIn size={14} />, href: member.linkedin },
            { icon: <FaTwitter size={14} />, href: member.twitter },
            { icon: <FaGithub size={14} />, href: member.github },
          ].map((s, i) => (
            <a
              key={i}
              href={s.href}
              style={{ transitionDelay: hovered ? `${i * 55}ms` : "0ms" }}
              className="w-10 h-10 rounded-full bg-white text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition-all duration-200 shadow-lg"
              onClick={(e) => e.stopPropagation()}
            >
              {s.icon}
            </a>
          ))}
        </div>

        {/* Blue bottom accent */}
        <div className="absolute bottom-0 left-0 w-full h-[3px] bg-gradient-to-r from-blue-600 to-blue-400" />
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-bold text-gray-800 text-lg leading-tight">{member.name}</h3>
        <p className="text-blue-600 text-sm font-semibold mt-0.5 mb-3">{member.role}</p>

        {/* Bio fades in on hover */}
        <div
          className="overflow-hidden transition-all duration-300"
          style={{ maxHeight: hovered ? "80px" : "0px", opacity: hovered ? 1 : 0 }}
        >
          <p className="text-gray-500 text-xs leading-relaxed mb-3">{member.bio}</p>
        </div>

        {/* Skill pills */}
        <div className="flex flex-wrap gap-1.5">
          {member.skills.map((skill) => (
            <span
              key={skill}
              className="text-xs font-semibold bg-blue-50 text-blue-600 border border-blue-100 px-2.5 py-1 rounded-full"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function TeamPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden h-[520px] flex items-center">
        <Image src={teamImg} alt="Our Team" fill priority className="object-cover" />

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
            <FaStar size={9} /> The People Behind the Work
          </span>
          <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-5">
            Meet Our <span className="text-blue-500">Team</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl leading-relaxed">
            A passionate group of developers, designers, and strategists dedicated to building things that matter.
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

      {/* ── Intro ── */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Who We Are</p>
            <h2 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tight mb-5">
              Driven by Passion,
              <br />
              <span className="text-blue-600">Defined by Results</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
              We are a remote-first team of specialists spanning development, design, marketing, and operations — united by a single goal: delivering exceptional work that drives real business growth for our clients.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── Team Grid ── */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6">

          <Reveal className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Our People</p>
            <h2 className="text-4xl font-black text-gray-800 tracking-tight">
              The Faces of Marketix
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <TeamCard key={member.name} member={member} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Values strip ── */}
      <section className="py-16 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {[
              { num: "01", title: "Ownership", desc: "We treat every project like it is our own business. No excuses, full accountability." },
              { num: "02", title: "Transparency", desc: "Open communication at every step. You always know exactly where your project stands." },
              { num: "03", title: "Excellence", desc: "We never ship average work. Every deliverable is reviewed, refined, and built to last." },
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
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">We Are Hiring</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-5">
            Want to Join the <span className="text-blue-500">Team?</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            We are always looking for talented people who love building great things. If that sounds like you, we would love to hear from you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-9 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1"
            >
              Get In Touch <FaArrowRight size={13} />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-sm px-9 py-4 rounded-full transition-all duration-200"
            >
              See Our Work <FiArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </section>

    </main>
  );
}