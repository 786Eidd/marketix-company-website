import type { Metadata } from "next";
import Service from '@/app/services/service'

export const metadata: Metadata = {
  title: "Marketix international | Service",
  description: "Marketix International is a professional digital services company based in Gilgit, Pakistan, offering high-quality web development, digital marketing, SEO, and automation solutions for businesses worldwide.We help startups, small businesses, and growing brands build a strong online presence through modern website development using React and Next.js, result-driven digital marketing strategies, and advanced SEO techniques that improve search engine rankings and drive organic traffic.Our services include custom website development, e-commerce solutions, search engine optimization (SEO), social media marketing, PPC advertising, graphic design, video editing, AI automation, and CRM setup. Every solution is tailored to meet your business goals—whether it’s generating leads, increasing conversions, or scaling your operations.With a focus on performance, user experience, and measurable results, we deliver fast, scalable, and conversion-focused digital solutions. Our team combines technical expertise with market insights to help businesses grow, compete, and succeed in the digital world.Partner with Marketix International to transform your ideas into powerful digital solutions and take your business to the next level.",
};
const page = () => {
  return (
    <div>
      <Service/>
    </div>
  )
}

export default page
