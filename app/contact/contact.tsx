"use client";

import { useEffect, useRef, useState, ReactNode, FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FaArrowRight, FaStar, FaMapMarkerAlt, FaPhone, FaEnvelope,
  FaLinkedinIn, FaTwitter, FaFacebookF, FaInstagram,
  FaCheckCircle, FaPaperPlane, FaSpinner,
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
   Floating Label Input
───────────────────────────────────────── */
function FloatingInput({
  id, label, type = "text", required = false, value, onChange,
}: {
  id: string; label: string; type?: string; required?: boolean;
  value: string; onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  return (
    <div className="relative group">
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full px-4 pt-6 pb-2 rounded-2xl border border-gray-200 bg-white text-gray-800 text-sm font-medium outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 hover:border-gray-300 peer"
        placeholder=" "
      />
      <label
        htmlFor={id}
        style={{
          top: floated ? "8px" : "50%",
          transform: floated ? "translateY(0) scale(0.78)" : "translateY(-50%) scale(1)",
          color: focused ? "#2563eb" : "#9ca3af",
          transformOrigin: "left",
          transition: "all 0.2s ease",
        }}
        className="absolute left-4 pointer-events-none font-semibold text-sm"
      >
        {label}
      </label>
      {/* Bottom accent line */}
      <div
        className="absolute bottom-0 left-4 right-4 h-[2px] bg-blue-600 rounded-full transition-all duration-300"
        style={{ opacity: focused ? 1 : 0, transform: focused ? "scaleX(1)" : "scaleX(0)" }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────
   Floating Label Textarea
───────────────────────────────────────── */
function FloatingTextarea({
  id, label, required = false, value, onChange,
}: {
  id: string; label: string; required?: boolean;
  value: string; onChange: (v: string) => void;
}) {
  const [focused, setFocused] = useState(false);
  const floated = focused || value.length > 0;

  return (
    <div className="relative">
      <textarea
        id={id}
        required={required}
        rows={4}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className="w-full px-4 pt-7 pb-3 rounded-2xl border border-gray-200 bg-white text-gray-800 text-sm font-medium outline-none transition-all duration-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/10 hover:border-gray-300 resize-none"
        placeholder=" "
      />
      <label
        htmlFor={id}
        style={{
          top: floated ? "10px" : "20px",
          color: focused ? "#2563eb" : "#9ca3af",
          fontSize: floated ? "11px" : "14px",
          transition: "all 0.2s ease",
        }}
        className="absolute left-4 pointer-events-none font-semibold"
      >
        {label}
      </label>
      <div
        className="absolute bottom-0 left-4 right-4 h-[2px] bg-blue-600 rounded-full transition-all duration-300"
        style={{ opacity: focused ? 1 : 0, transform: focused ? "scaleX(1)" : "scaleX(0)" }}
      />
    </div>
  );
}

/* ─────────────────────────────────────────
   Contact Info Card
───────────────────────────────────────── */
function InfoCard({
  icon, title, lines, index,
}: {
  icon: ReactNode; title: string; lines: string[]; index: number;
}) {
  const { ref, visible } = useReveal();
  const [hovered, setHovered] = useState(false);
  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${index * 100}ms`,
        opacity: visible ? 1 : 0,
        transform: visible ? "translateY(0)" : "translateY(24px)",
        transition: "opacity 0.6s ease, transform 0.6s ease",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm hover:shadow-xl hover:shadow-blue-600/10 hover:-translate-y-1.5 transition-all duration-300 flex items-start gap-4"
    >
      <div
        className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0 transition-all duration-300"
        style={{ transform: hovered ? "scale(1.1) rotate(-5deg)" : "scale(1) rotate(0)" }}
      >
        {icon}
      </div>
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-1">{title}</p>
        {lines.map((line, i) => (
          <p key={i} className="text-gray-700 text-sm font-semibold leading-relaxed">{line}</p>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function page() {
  const [form, setForm] = useState({
    name: "", email: "", phone: "", subject: "", message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const services = [
    "Graphic Design", "Bookkeeping", "Web Development",
    "AI & Automation", "Digital Marketing", "Mobile Development",
  ];

  /* ── REAL handleSubmit — calls /api/contact ── */
 const handleSubmit = async (e: FormEvent) => {
  e.preventDefault();
  
  // ─── Client‑side validation (uses same rules as backend) ───
  if (!form.name.trim() || form.name.length < 2) {
    setErrorMsg("Name must be at least 2 characters.");
    setStatus("error");
    return;
  }
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    setErrorMsg("Please enter a valid email address.");
    setStatus("error");
    return;
  }
  if (!form.subject.trim() || form.subject.length < 3) {
    setErrorMsg("Subject must be at least 3 characters.");
    setStatus("error");
    return;
  }
  if (!form.message.trim() || form.message.length < 10) {
    setErrorMsg("Message must be at least 10 characters.");
    setStatus("error");
    return;
  }
  // phone is optional – no validation needed
  // service is optional – no validation needed
  // ──────────────────────────────────────────────────────────

  setStatus("sending");
  setErrorMsg("");

  try {
    const res = await fetch("../api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        ...(selectedService && { service: selectedService }),
      })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data?.error ?? "Something went wrong.");
    setStatus("sent");
  } catch (err: unknown) {
    setErrorMsg(err instanceof Error ? err.message : "Network error.");
    setStatus("error");
  }
};

  return (
    <main className="min-h-screen bg-white">

      {/* ── Hero ── */}
      <section className="relative overflow-hidden h-[520px] flex items-center">
        {/* Background gradient instead of image for contact */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900" />

        {/* Animated glow orbs */}
        <div className="absolute top-10 right-1/4 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[130px] opacity-20 z-10 pointer-events-none animate-pulse" />
        <div className="absolute bottom-10 left-1/4 w-[300px] h-[300px] bg-blue-400 rounded-full blur-[100px] opacity-10 z-10 pointer-events-none" />

        {/* Grid texture */}
        <div
          className="absolute inset-0 z-10 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: "linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-20 w-10/12 m-auto">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-blue-400 border border-blue-500/30 bg-blue-500/10 px-4 py-2 rounded-full mb-5">
            <FaStar size={9} /> We'd Love to Hear From You
          </span>
          <h1 className="text-6xl md:text-7xl font-black text-white leading-[1.05] tracking-tight mb-5">
            Get In <span className="text-blue-500">Touch</span>
          </h1>
          <p className="text-gray-300 text-lg max-w-xl leading-relaxed">
            Whether you want to enroll in a course, collaborate with us, or just say hello — we're always just a message away.
          </p>
        </div>

        {/* Wave */}
        <div className="absolute bottom-0 left-0 w-full z-20 overflow-hidden leading-[0]">
          <svg viewBox="0 0 1440 60" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" className="w-full h-14 fill-white">
            <path d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* ── Contact Info Cards ── */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <InfoCard
            index={0}
            icon={<FaMapMarkerAlt size={16} />}
            title="Visit Us"
            lines={["Gilgit Baltistan", "Ali Business Complex, 3rd Floor, Office No. 5, Zulfiqarabad, Jutail, Gilgit"]}
          />
          <InfoCard
            index={1}
            icon={<FaPhone size={16} />}
            title="Call Us"
            lines={["+923172982093", "Mon – Sat, 9am – 6pm"]}
          />
          <InfoCard
            index={2}
            icon={<FaEnvelope size={16} />}
            title="Email Us"
            lines={["markertixinternational@gmail.com", "We reply within 24 hours"]}
          />
        </div>
      </section>

      {/* ── Main Contact Section ── */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

            {/* ── Left: Info + Social ── */}
            <div>
              <Reveal direction="left">
                <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Contact Us</p>
                <h2 className="text-4xl md:text-5xl font-black text-gray-800 tracking-tight mb-6 leading-[1.1]">
                  Let's Start a<br />
                  <span className="text-blue-600">Conversation</span>
                </h2>
              </Reveal>

              <Reveal delay={100} direction="left">
                <p className="text-gray-500 leading-relaxed mb-8">
                  Have a question about our courses? Want to partner with us or hire from our talent pool? Fill out the form and our team will get back to you within 24 hours.
                </p>
              </Reveal>

              {/* Services quick pick */}
              <Reveal delay={160} direction="left">
                <p className="text-sm font-bold text-gray-700 mb-3">Interested in:</p>
                <div className="flex flex-wrap gap-2 mb-8">
                  {services.map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedService(selectedService === s ? null : s)}
                      className="text-xs font-semibold px-3.5 py-2 rounded-full border transition-all duration-200"
                      style={{
                        background: selectedService === s ? "#2563eb" : "white",
                        color: selectedService === s ? "white" : "#4b5563",
                        borderColor: selectedService === s ? "#2563eb" : "#e5e7eb",
                        transform: selectedService === s ? "scale(1.05)" : "scale(1)",
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </Reveal>

              {/* Working hours */}
              <Reveal delay={220} direction="left">
                <div className="bg-white rounded-3xl border border-gray-100 p-6 shadow-sm mb-8">
                  <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-4">Office Hours</p>
                  <div className="space-y-2.5">
                    {[
                      { day: "Monday – Friday", hours: "9:00 AM – 6:00 PM" },
                      { day: "Saturday", hours: "10:00 AM – 3:00 PM" },
                      { day: "Sunday", hours: "Closed" },
                    ].map((row) => (
                      <div key={row.day} className="flex justify-between items-center text-sm">
                        <span className="text-gray-500 font-medium">{row.day}</span>
                        <span className={`font-bold ${row.hours === "Closed" ? "text-red-400" : "text-gray-800"}`}>
                          {row.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </Reveal>

              {/* Social */}
              <Reveal delay={280} direction="left">
                <p className="text-sm font-bold text-gray-700 mb-3">Follow Us</p>
                <div className="flex gap-3">
                  {[
                    { icon: <FaLinkedinIn size={14} />, href: "https://www.linkedin.com/company/111419967/admin/dashboard/", label: "LinkedIn" },
                    { icon: <FaTwitter size={14} />, href: "#", label: "Twitter" },
                    { icon: <FaFacebookF size={14} />, href: "#", label: "Facebook" },
                    { icon: <FaInstagram size={14} />, href: "#", label: "Instagram" },
                  ].map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      aria-label={s.label}
                      className="w-10 h-10 rounded-full bg-white border border-gray-200 text-gray-500 hover:bg-blue-600 hover:text-white hover:border-blue-600 hover:-translate-y-1 flex items-center justify-center transition-all duration-200 shadow-sm"
                    >
                      {s.icon}
                    </a>
                  ))}
                </div>
              </Reveal>
            </div>

            {/* ── Right: Form ── */}
            <Reveal direction="right" delay={100}>
              <div className="bg-white rounded-3xl border border-gray-100 shadow-lg shadow-blue-600/5 p-8">
                {status === "sent" ? (
                  /* Success state */
                  <div className="flex flex-col items-center justify-center text-center py-12 gap-4">
                    <div className="w-20 h-20 rounded-full bg-blue-50 flex items-center justify-center mb-2">
                      <FaCheckCircle className="text-blue-600" size={36} />
                    </div>
                    <h3 className="text-2xl font-black text-gray-800">Message Sent!</h3>
                    <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
                      Thank you for reaching out. Our team will get back to you within 24 hours.
                    </p>
                    <button
                      onClick={() => {
                        setStatus("idle");
                        setErrorMsg("");
                        setForm({ name: "", email: "", phone: "", subject: "", message: "" });
                        setSelectedService(null);
                      }}
                      className="mt-4 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-7 py-3 rounded-full transition-all duration-200 hover:shadow-lg hover:shadow-blue-600/30 hover:-translate-y-0.5"
                    >
                      Send Another <FaArrowRight size={11} />
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} method="POST" className="space-y-4">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-1">Send a Message</p>
                      <h3 className="text-2xl font-black text-gray-800 tracking-tight mb-5">We'll Reply Within 24hrs</h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FloatingInput
                        id="name" label="Full Name" required
                        value={form.name} onChange={(v) => setForm({ ...form, name: v })}
                      />
                      <FloatingInput
                        id="email" label="Email Address" type="email" required
                        value={form.email} onChange={(v) => setForm({ ...form, email: v })}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <FloatingInput
                        id="phone" label="Phone Number" type="tel"
                        value={form.phone} onChange={(v) => setForm({ ...form, phone: v })}
                      />
                      <FloatingInput
                        id="subject" label="Subject" required
                        value={form.subject} onChange={(v) => setForm({ ...form, subject: v })}
                      />
                    </div>

                    {/* Course interest auto-filled */}
                    {selectedService && (
                      <div className="flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-2xl px-4 py-3">
                        <FaCheckCircle className="text-blue-500 flex-shrink-0" size={13} />
                        <p className="text-blue-700 text-xs font-semibold">
                          Interested in: <span className="font-black">{selectedService}</span>
                        </p>
                      </div>
                    )}

                    <FloatingTextarea
                      id="message" label="Your Message" required
                      value={form.message} onChange={(v) => setForm({ ...form, message: v })}
                    />

                    {/* ── Error banner ── */}
                    {status === "error" && (
                      <div className="flex items-start gap-3 bg-red-50 border border-red-200 rounded-2xl px-4 py-3">
                        <span className="text-red-500 mt-0.5 flex-shrink-0">⚠</span>
                        <div>
                          <p className="text-red-700 text-xs font-bold mb-0.5">Failed to send</p>
                          <p className="text-red-600 text-xs leading-relaxed">{errorMsg}</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setStatus("idle")}
                          className="ml-auto text-red-400 hover:text-red-600 text-xs font-bold"
                        >
                          ✕
                        </button>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="w-full inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-400 text-white font-bold text-sm px-8 py-4 rounded-2xl transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-0.5 mt-2"
                    >
                      {status === "sending" ? (
                        <>
                          <FaSpinner className="animate-spin" size={14} />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send Message <FaPaperPlane size={13} />
                        </>
                      )}
                    </button>

                    <p className="text-center text-gray-400 text-xs pt-1">
                      We respect your privacy. No spam, ever.
                    </p>
                  </form>
                )}
              </div>
            </Reveal>

          </div>
        </div>
      </section>

      {/* ── Map ── */}
      <section className="py-20 bg-white border-t border-gray-100">
        <div className="max-w-6xl mx-auto px-6">
          <Reveal className="text-center mb-10">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Find Us</p>
            <h2 className="text-4xl font-black text-gray-800 tracking-tight mb-2">
              Visit Our <span className="text-blue-600">Campus</span>
            </h2>
            <p className="text-gray-500 text-base">Ali Business Complex, 3rd Floor, Office No. 5, Zulfiqarabad, Jutail, Gilgit</p>
          </Reveal>

          <Reveal delay={100}>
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

      {/* ── FAQ Strip ── */}
      <section className="py-20 bg-gray-50 border-y border-gray-100">
        <div className="max-w-5xl mx-auto px-6">
          <Reveal className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-widest text-blue-600 mb-3">Quick Answers</p>
            <h2 className="text-4xl font-black text-gray-800 tracking-tight">
              Frequently Asked <span className="text-blue-600">Questions</span>
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {[
              { q: "How do I enroll in a course?", a: "Fill out the contact form above or visit our campus directly. Our team will guide you through the enrollment process." },
              { q: "Are courses available online?", a: "Yes! We offer both in-person and remote learning options for most of our programs to make education accessible everywhere." },
              { q: "What is the course duration?", a: "Short courses run 4–8 weeks, while diploma programs are 3–6 months depending on the specialization you choose." },
              { q: "Do you offer payment plans?", a: "Absolutely. We have flexible installment plans designed to make quality education affordable for everyone in our community." },
            ].map((faq, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="bg-white rounded-2xl border border-gray-100 p-6 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-600/5 transition-all duration-300 group">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="w-6 h-6 rounded-full bg-blue-600 text-white text-xs font-black flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                      {i + 1}
                    </span>
                    <h4 className="font-bold text-gray-800 text-sm leading-snug">{faq.q}</h4>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed pl-9">{faq.a}</p>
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
          <p className="text-xs font-bold uppercase tracking-widest text-blue-400 mb-4">Ready to Begin?</p>
          <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight mb-5">
            Start Your Digital <span className="text-blue-500">Journey Today</span>
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Join 500+ students who are already building in-demand skills and thriving in the digital economy from Gilgit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/courses"
              className="inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-9 py-4 rounded-full transition-all duration-200 hover:shadow-xl hover:shadow-blue-600/30 hover:-translate-y-1"
            >
              Explore Courses <FaArrowRight size={13} />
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