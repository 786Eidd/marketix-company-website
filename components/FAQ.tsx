// components/FAQ.tsx
"use client";

import { useState } from "react";
import Image from "next/image";
import { FaBookOpen, FaArrowRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import TeamImg from '@/app/assets/about/teamImg.png';

interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    id: 1,
    question: "What courses do you offer?",
    answer:
      "We provide a wide range of courses in web development, data science, cloud computing, cybersecurity, and more. Our programs are designed to equip you with the latest industry skills.",
  },
  {
    id: 2,
    question: "Are the courses online or in-person?",
    answer:
      "We offer both online and in-person options to accommodate different learning styles and schedules. You can choose the format that works best for you.",
  },
  {
    id: 3,
    question: "Do you provide job placement assistance?",
    answer:
      "Yes! We have a dedicated career services team that helps students with resume building, interview preparation, and connecting with hiring partners.",
  },
];

const FAQ = () => {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggle = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section className="bg-gray-100 py-16 px-6">
      <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12 items-start">

        {/* Left Column */}
        <div className="flex-1">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2 text-blue-500 font-medium text-sm mb-3"
          >
            <FaBookOpen />
            <span>Everything You Need to Know About Us</span>
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-4xl font-extrabold text-gray-900 mb-10 leading-tight"
          >
            Frequently Asked Questions
          </motion.h2>

          {/* FAQ Items */}
          <div className="flex flex-col gap-4">
            {faqs.map((faq, idx) => {
              const isOpen = openId === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className={`bg-white rounded-2xl shadow-sm overflow-hidden border transition-colors duration-300 ${
                    isOpen ? "border-blue-200" : "border-transparent"
                  }`}
                >
                  {/* Question Row */}
                  <button
                    onClick={() => toggle(faq.id)}
                    className="w-full flex items-center justify-between px-6 py-5 text-left group"
                  >
                    <span
                      className={`font-semibold text-base transition-colors duration-300 ${
                        isOpen ? "text-blue-500" : "text-gray-900 group-hover:text-blue-400"
                      }`}
                    >
                      {faq.question}
                    </span>

                    {/* ✅ Single arrow that rotates — no icon swap */}
                    <motion.div
                      animate={{ rotate: isOpen ? 90 : 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className={`shrink-0 ml-4 transition-colors duration-300 ${
                        isOpen ? "text-blue-500" : "text-gray-400"
                      }`}
                    >
                      <FaArrowRight />
                    </motion.div>
                  </button>

                  {/* ✅ Smooth height + fade animation */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <hr className="border-gray-100 mx-6" />
                        <p className="px-6 py-5 text-gray-500 text-sm leading-relaxed">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>

                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Right Column — Image */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full lg:w-[420px] shrink-0"
        >
          <div className="rounded-3xl overflow-hidden h-[500px] w-full shadow-xl">
            <Image
              src={TeamImg}
              alt="Team working together"
              width={420}
              height={500}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default FAQ;