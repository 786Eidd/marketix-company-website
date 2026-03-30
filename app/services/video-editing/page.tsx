import ServicePageTemplate, { ServicePageData } from "@/components/ServicePageTemplate";
import {
  FaVideo, FaFilm, FaMusic, FaMagic,
  FaYoutube, FaInstagram, FaCut, FaClosedCaptioning,
} from "react-icons/fa";

const data: ServicePageData = {
  slug: "video-editing",
  icon: <FaVideo />,
  category: "Creative",
  title: "Video Editing",
  tagline: "Stories Worth Watching",
  heroDesc:
    "We transform raw footage into compelling visual stories — with precise editing, motion graphics, sound design, and color grading that captivate audiences and drive engagement.",
  overview:
    "Video is the most powerful content format in the digital age, and the quality of your editing determines whether viewers stay or scroll. Our editors bring cinematic precision and creative storytelling to every project — whether it's a 15-second Instagram reel, a 10-minute YouTube documentary, or a full brand commercial. We handle everything from rough cut to final export, ready for every platform.",
  benefits: [
    "Professional-grade edits that elevate your brand perception",
    "Fast turnaround times without sacrificing quality",
    "Platform-optimized exports for YouTube, Instagram, TikTok, and more",
    "Consistent visual style across all your video content",
    "Engaging storytelling that keeps viewers watching longer",
    "Unlimited revisions until you're completely satisfied",
  ],
  features: [
    { icon: <FaCut size={16} />, title: "Precision Editing", desc: "Frame-perfect cuts, pacing, and sequencing that keep viewers engaged from first second to last." },
    { icon: <FaMagic size={16} />, title: "Motion Graphics", desc: "Custom animated titles, lower-thirds, transitions, and infographics that bring your brand to life." },
    { icon: <FaFilm size={16} />, title: "Color Grading", desc: "Professional color correction and grading to give your footage a cinematic, polished look." },
    { icon: <FaMusic size={16} />, title: "Sound Design", desc: "Music selection, sound effects, voiceover cleanup, and audio leveling for crisp, professional sound." },
    { icon: <FaYoutube size={16} />, title: "YouTube Production", desc: "Long-form YouTube video editing with chapters, end screens, cards, and retention-optimized cuts." },
    { icon: <FaInstagram size={16} />, title: "Short-Form Reels", desc: "High-impact 15–90 second edits for Instagram, TikTok, and YouTube Shorts that maximize views." },
  ],
  process: [
    { step: "01", title: "Brief & Raw Footage", desc: "You share your footage, reference videos, brand guidelines, and a brief explaining your vision and goals." },
    { step: "02", title: "Rough Cut", desc: "We assemble the first edit with pacing, structure, and music — sent for your initial feedback within 2–3 days." },
    { step: "03", title: "Refine & Polish", desc: "We apply color grading, motion graphics, sound design, and all revisions based on your feedback." },
    { step: "04", title: "Final Delivery", desc: "You receive all final files in platform-optimized formats (MP4, MOV) ready to upload and publish." },
  ],
  faqs: [
    { q: "What formats do you accept for raw footage?", a: "We accept all major formats including MP4, MOV, AVI, MXF, R3D, and files from any camera system or phone." },
    { q: "How long does a typical edit take?", a: "Short-form reels (under 2 min) take 1–2 days. Long-form videos take 3–5 days. Rush turnaround is available." },
    { q: "Do you provide music or do I supply it?", a: "We have access to a library of licensed royalty-free music. You can also provide your own tracks — we'll make it work." },
    { q: "How many revisions are included?", a: "We include unlimited reasonable revisions until you're happy. We want the final product to be exactly what you envisioned." },
  ],
  relatedLinks: [
    { title: "Graphic Designing", href: "/services/graphic-designing" },
    { title: "Digital Marketing", href: "/services/digital-marketing" },
    { title: "Content Writing", href: "/services/content-writing" },
  ],
};

export default function VideoEditingPage() {
  return <ServicePageTemplate data={data} />;
}   