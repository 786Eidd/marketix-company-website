"use client"; // ✅ Fix 1: Add this — required for useState + framer-motion

import { FC, useState } from "react";
import { Testimonial } from "@/app/types";
import { FaQuoteLeft, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import TeamImg from '@/app/assets/about/teamImg.png'


interface Props {
    testimonials: Testimonial[];
}

const TestimonialSlider: FC<Props> = ({ testimonials }) => {
    const [current, setCurrent] = useState(0);

    const nextSlide = () => {
        setCurrent((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    };

    const prevSlide = () => {
        setCurrent((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    };

    return (
        <div className="relative w-full  bg-gradient-to-b from-gray-900 to-gray-800 flex items-center justify-center overflow-hidden py-16">
            {/* Floating Images — hidden on small screens to avoid overlap */}
            {testimonials.slice(0, 5).map((t, idx) => (
                <motion.img
                    key={t.id}
                    src={t.image}
                    alt={t.name}
                    className="absolute w-24 h-24 rounded-full border-2 border-white shadow-lg hidden lg:block"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: [0, -20, 0],  // ✅ moves up and down continuously
                    }}
                    transition={{
                        opacity: { duration: 0.5, delay: idx * 0.2 },
                        scale: { duration: 0.5, delay: idx * 0.2 },
                        y: {
                            duration: 2 + idx * 0.5,   // ✅ each image floats at slightly different speed
                            repeat: Infinity,         
                            ease: "easeInOut",   
                            delay: idx * 0.3,           
                        },
                    }}
                    style={{ 
                        ...[
                            { top: "10%", left: "5%" },
                            { top: "60%", left: "5%" },
                            { top: "10%", right: "5%" },
                            { top: "60%", right: "5%" },
                            { top: "35%", left: "50%", transform: "translateX(-50%)" }, 
                        ][idx],
                    }}
                />
            ))}

            {/* Main Testimonial */}
            <div className="text-center max-w-xl mx-auto px-4">
                <h2 className="text-4xl font-bold text-white mb-8">
                    Our Happy <span className="text-blue-500">Clients</span>
                </h2>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={testimonials[current].id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.5 }}
                    >
                        <FaQuoteLeft className="mx-auto text-white text-4xl mb-4" />
                        <p className="text-gray-300 text-lg mb-6">
                            {testimonials[current].text}
                        </p>
                        <div className="flex justify-center gap-4 items-center">
                            <img
                                src={testimonials[current].image}
                                alt={testimonials[current].name}
                                className="w-16 h-16 rounded-full border-2 border-white mb-2"
                            />
                            <div className="text-start">
                                <h3 className="text-white font-semibold">
                                    {testimonials[current].name}
                                </h3>
                                <p className="text-gray-400 text-sm">{testimonials[current].role}</p>
                            </div>
                        </div>

                        <div className="flex space-x-2 mt-6 justify-center">
                            {testimonials.map((_, idx) => (
                                <span
                                    key={idx}
                                    className={`w-3 h-3 rounded-full cursor-pointer transition-colors duration-300 ${idx === current ? "bg-blue-500" : "bg-gray-600"
                                        }`}
                                    onClick={() => setCurrent(idx)}
                                />
                            ))}
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* ✅ Fix 4: Actually use prevSlide / nextSlide buttons */}
                <div className="flex justify-center gap-6 mt-8">
                    <button
                        onClick={prevSlide}
                        className="text-white bg-gray-700 hover:bg-blue-500 cursor-pointer transition-colors p-3 rounded-full"
                        aria-label="Previous"
                    >
                        <FaChevronLeft />
                    </button>
                    <button
                        onClick={nextSlide}
                        className="text-white bg-gray-700 hover:bg-blue-500 cursor-pointer transition-colors p-3 rounded-full"
                        aria-label="Next"
                    >
                        <FaChevronRight />
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TestimonialSlider;