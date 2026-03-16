// app/about/page.tsx  (or pages/about.tsx)
// Next.js 14 · TypeScript · Tailwind CSS
// Drop this file in your app/about/ directory.
// Assumes you already have a <Navbar /> and <Footer /> imported at layout level.

import Image from "next/image";

// ─── Data ────────────────────────────────────────────────────────────────────

const stats = [
  { label: "Students Trained", value: "500+" },
  { label: "Courses Offered", value: "20+" },
  { label: "Expert Trainers", value: "15+" },
  { label: "Success Rate", value: "95%" },
];

const pillars = [
  {
    number: "01",
    title: "Our Vision",
    color: "text-amber-500",
    desc: "To be the leading partner in empowering individuals and businesses through innovative skill development, driving sustainable growth and lasting impact.",
  },
  {
    number: "02",
    title: "Our Mission",
    color: "text-amber-500",
    desc: "We aim to bridge the skills gap by providing accessible, top-quality training, fostering a community of skilled professionals ready to excel in today's digital landscape.",
  },
  {
    number: "03",
    title: "Our Goals",
    color: "text-amber-500",
    desc: "We aim to empower individuals with freelancing skills, provide market-driven training, ensure quality, drive growth, and build a supportive professional community.",
  },
];

const services = [
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
    title: "Digital Soft Skills Development",
    desc: "Training in key soft skills such as communication, time management, and project management, which are crucial for freelancing success.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M20.25 14.15v4.25c0 1.094-.787 2.036-1.872 2.18-2.087.277-4.216.42-6.378.42s-4.291-.143-6.378-.42c-1.085-.144-1.872-1.086-1.872-2.18v-4.25m16.5 0a2.18 2.18 0 00.75-1.661V8.706c0-1.081-.768-2.015-1.837-2.175a48.114 48.114 0 00-3.413-.387m4.5 8.006c-.194.165-.42.295-.673.38A23.978 23.978 0 0112 15.75c-2.648 0-5.195-.429-7.577-1.22a2.016 2.016 0 01-.673-.38m0 0A2.18 2.18 0 013 12.489V8.706c0-1.081.768-2.015 1.837-2.175a48.111 48.111 0 013.413-.387m7.5 0V5.25A2.25 2.25 0 0013.5 3h-3a2.25 2.25 0 00-2.25 2.25v.894m7.5 0a48.667 48.667 0 00-7.5 0M12 12.75h.008v.008H12v-.008z" />
      </svg>
    ),
    title: "Freelancing Skills Workshops",
    desc: "Hands-on workshops develop key freelancing skills through practical training. Personalized career guidance to help participants build successful freelancing careers.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21L3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
      </svg>
    ),
    title: "Custom Training Solutions",
    desc: "Tailored training programs designed to meet the specific needs of businesses and individuals, ensuring accessible and effective skill development.",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} className="w-8 h-8">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25zM6.75 12h.008v.008H6.75V12zm0 3h.008v.008H6.75V15zm0 3h.008v.008H6.75V18z" />
      </svg>
    ),
    title: "Career Coaching and Mentoring",
    desc: "Personalized guidance and support to help individuals navigate their freelancing careers, set goals, and achieve professional success.",
  },
];

const galleryImages = [
  "/gallery1.jpg",
  "/gallery2.jpg",
  "/gallery3.jpg",
  "/gallery4.jpg",
  "/gallery5.jpg",
];

// ─── Component ────────────────────────────────────────────────────────────────

export default function page() {
  return (
    <main className="font-sans text-gray-800  overflow-x-hidden">

      {/* ── Hero Banner ── */}
      <section className="relative h-64 md:h-80 flex items-center">
        <div className="absolute inset-0 bg-gray-800/70 z-10" />
        {/* Replace src with your actual hero image */}
        <div className="absolute inset-0 bg-[url('/about-hero.jpg')] bg-cover bg-center" />
        <div className="relative z-20 max-w-6xl mx-auto px-6">
          <h1 className="text-4xl md:text-5xl font-bold text-white">About Our Company</h1>
        </div>
      </section>

      {/* ── Intro Copy ── */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          We are digital creative agency in Chitral
        </h2>
        <div className="space-y-4 text-gray-600 leading-relaxed max-w-3xl">
          <p>
            Hub Re-Connect is a start-up tech company in the Chitral District. Since the company
            stands on the notion of digital skills as an academic initiative, we are offering short
            courses &amp; diploma courses.
          </p>
          <p>
            Hub Beconnect is dedicated to equipping individuals and organizations with the vital
            freelancing skills necessary to thrive in the modern digital landscape. Founded on the
            principles of innovation, excellence, and community, we provide top-tier training in
            essential areas such as bookkeeping and graphic designing.
          </p>
          <p>At Hub Beconnect, we are committed to exceptional service and integrity.</p>
          <p>
            Our team of experienced professionals understands the unique needs of our clients,
            offering tailored solutions that help them navigate complexity, seize opportunities, and
            excel in their careers. By fostering a supportive community of skilled professionals, we
            enable collaboration, knowledge sharing, and mutual growth.
          </p>
          <p>
            Join us at Hub Beconnect and take the next step in your professional journey. Together,
            we can achieve excellence and strategic success.
          </p>
        </div>
      </section>

      {/* ── Stats Strip ── */}
      <section className="bg-gray-900 py-12">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="text-3xl md:text-4xl font-bold text-amber-400">{s.value}</p>
              <p className="text-gray-300 mt-1 text-sm">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Gallery + Vision/Mission/Goals ── */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        {/* Image grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-14">
          <div className="md:col-span-2 rounded-xl overflow-hidden h-64 bg-gray-200 relative">
            <Image
              src="/about-team1.jpg"
              alt="Team working together"
              fill
              className="object-cover"
            />
          </div>
          <div className="rounded-xl overflow-hidden h-64 bg-gray-200 relative">
            <Image
              src="/about-team2.jpg"
              alt="Workshop session"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Vision / Mission / Goals */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pillars.map((p) => (
            <div key={p.title}>
              <span className="text-xs font-semibold text-amber-500 tracking-widest">{p.number}</span>
              <h3 className={`text-lg font-bold mt-1 mb-3 ${p.color}`}>{p.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Career Skills Mastery ── */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-center tracking-widest uppercase text-gray-900 mb-14">
            Career Skills Mastery
          </h2>

          {/* Arrow flow line — visible md+ */}
          <div className="hidden md:flex items-start justify-between relative mb-2">
            {/* connecting dashed line */}
            <div className="absolute top-10 left-[12.5%] right-[12.5%] h-px border-t-2 border-dashed border-amber-300 z-0" />
            {services.map((svc, i) => (
              <div key={svc.title} className="relative z-10 flex flex-col items-center text-center w-1/4 px-4">
                {/* Step number badge */}
                <div className="absolute -top-3 right-6 w-5 h-5 rounded-full bg-amber-400 text-white text-[10px] font-bold flex items-center justify-center">
                  {String(i + 1).padStart(2, "0")}
                </div>
                {/* Icon circle */}
                <div className="w-20 h-20 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-gray-700 mb-5">
                  {svc.icon}
                </div>
                <h4 className="font-bold text-gray-900 text-sm mb-2">{svc.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>

          {/* Mobile grid */}
          <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-8">
            {services.map((svc, i) => (
              <div key={svc.title} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-full bg-white shadow border border-gray-100 flex items-center justify-center text-gray-700 mb-4">
                  {svc.icon}
                </div>
                <h4 className="font-bold text-gray-900 text-sm mb-2">{svc.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{svc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Explore Gallery ── */}
      <section className="relative py-20">
        {/* Dark overlay banner */}
        <div className="absolute inset-0 bg-[url('/gallery-bg.jpg')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gray-900/75" />

        <div className="relative z-10 max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Explore Our Gallery</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
            {galleryImages.map((src, i) => (
              <div
                key={i}
                className="relative rounded-xl overflow-hidden h-44 bg-gray-700 border-2 border-amber-400/40 hover:border-amber-400 transition-colors duration-300"
              >
                <Image
                  src={src}
                  alt={`Gallery image ${i + 1}`}
                  fill
                  className="object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}