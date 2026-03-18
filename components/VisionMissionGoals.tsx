// components/VisionMissionGoals.tsx
"use client";

import { motion } from "framer-motion";
import {
    FaLightbulb,
    FaMoneyBillWave,
    FaUsers,
    FaClipboardList,
} from "react-icons/fa";

const cards = [
    {
        number: "01",
        title: "Vision",
        description:
            "To be the leading partner in empowering individuals and businesses through innovative skill development, driving sustainable growth and lasting impact.",
    },
    {
        number: "02",
        title: "Mission",
        description:
            "We aim to bridge the skills gap by providing accessible, top-quality training, fostering a community of skilled professionals ready to excel in today's digital landscape.",
    },
    {
        number: "03",
        title: "Goals",
        description:
            "We aim to empower individuals with freelancing skills, provide market-driven training, ensure quality, drive growth, and build a supportive professional community.",
    },
];
 

const VisionMissionGoals = () => {
    return (
        <section className="py-16 px-6">
            <div className="mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                {cards.map((card, idx) => (
                    <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: idx * 0.15 }}
                        className="bg-white rounded-2xl p-8 shadow-sm flex flex-col gap-4"
                    >
                        <div className="w-10 h-10 border-2 border-dashed border-blue-400 rounded-md flex items-center justify-center">
                            <span className="text-gray-500 text-xs font-bold">{card.number}</span>
                        </div>
                        <h3 className="text-xl font-extrabold text-gray-700">
                            Our{" "}
                            <span className="text-blue-500">{card.title}</span>
                        </h3>

                        <p className="text-gray-500 text-sm leading-relaxed">
                            {card.description}
                        </p>
                    </motion.div>
                ))}
            </div>
 
        </section>
    );
};

export default VisionMissionGoals;