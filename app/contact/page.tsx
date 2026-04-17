import type { Metadata } from "next";
import Contact from './contact'

export const metadata: Metadata = {
  title: "Marketix international | Contact",
  description: "Contact Marketix International for web development, SEO, and digital marketing services. Get expert support for your business growth within 24 hours.",
};

const page = () => {
  return (
    <div>
      <Contact/>
    </div>
  )
}

export default page
