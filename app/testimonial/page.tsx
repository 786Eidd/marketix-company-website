import type { Metadata } from "next";
import TestimoialPAge from './testimonialPage'


export const metadata: Metadata = {
  title: "Marketix international | Testimonials",
  description: "Read client testimonials of Marketix International and see how our web development, SEO, and digital marketing services deliver real business results.",
};

const page = () => {
  return (
    <div>
      <TestimoialPAge/>
    </div>
  )
}

export default page
