import type { Metadata } from "next";
import AboutMain from './about'

export const metadata: Metadata = {
  title: "Marketix international | About",
  description: "Marketix International is a results-driven tech company based in Gilgit-Baltistan, Pakistan, specializing in web development, digital marketing, and custom IT solutions for businesses We work with startups, small businesses, and growing brands to design high-performance websites, build scalable digital platforms, and execute marketing strategies that drive real results. From modern frontend development using React and Next.js to complete business solutions, we focus on delivering quality, performance, and growth. Our team combines technical expertise with a deep understanding of market trends to help clients improve their online presence, attract customers, and increase revenue. Whether you need a business website, a custom platform, or a digital marketing strategy, Marketix International provides reliable solutions tailored to your goals.",
};
const page = () => {
  return (
    <div>
      <AboutMain/>
    </div>
  )
}

export default page
