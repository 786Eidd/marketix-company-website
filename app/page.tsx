import type { Metadata } from "next";
import MainIndex from '@/app/home/index'

export const metadata: Metadata = {
  title: "Marketix international | Home",
  description: "Marketix International is a tech company in Gilgit, Pakistan, providing professional web development, digital marketing, and IT solutions. We help businesses build strong digital presence, generate leads, and scale in competitive online markets.",
};
/* ─────────────────────────────────────────
   Page
───────────────────────────────────────── */
export default function Home() {
  
  return (
    <MainIndex/>
  );
}