import { Testimonial } from "@/app/types";
import TeamImg from '@/app/assets/about/teamImg.png';

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "John Doe",
    role: "Software Engineer",
    text: "Globally streamline enterprise-wide relationships via adaptive markets.",
    image: TeamImg.src, // ✅ extract .src string
  },
  {
    id: 2,
    name: "Jane Smith",
    role: "UI/UX Designer",
    text: "Amazing service and support, helped me transform my business presence online!",
    image: TeamImg.src, // ✅
  },
  {
    id: 3,
    name: "Mike Johnson",
    role: "Digital Marketer",
    text: "Highly professional team, very responsive and creative solutions.",
    image: TeamImg.src, // ✅
  },
  {
    id: 4,
    name: "Mike Johnson",
    role: "Digital Marketer",
    text: "Highly professional team, very responsive and creative solutions.",
    image: TeamImg.src, // ✅
  },
];