"use client";

import { motion } from "framer-motion";
import { Shield, Code2, Brain } from "lucide-react";
import AnimatedText from "./AnimatedText";
import Marquee from "./Marquee";

const services = [
    {
        icon: Shield,
        title: "Cloud Security",
        desc: "Designing enterprise-grade security postures using Zero Trust principles and Zscaler technologies.",
        tags: ["Zscaler ZTA", "Access Control", "Threat Prevention", "Secure Web Gateways"],
        gradient: "from-[#F57799]/10 via-[#FB9B8F]/5 to-transparent",
        iconBg: "bg-[#F57799]/10 border-[#F57799]/20 text-[#F57799]",
        borderHover: "hover:border-[#F57799]/40",
        dot: "bg-[#F57799]",
    },
    {
        icon: Code2,
        title: "Full-Stack Development",
        desc: "Building scalable applications from database design to polished interactive interfaces.",
        tags: ["Java", "React JS", "SQL", "Data Structures", "HTML/CSS/JS"],
        gradient: "from-[#FB9B8F]/10 via-[#FDC3A1]/5 to-transparent",
        iconBg: "bg-[#FB9B8F]/10 border-[#FB9B8F]/20 text-[#FB9B8F]",
        borderHover: "hover:border-[#FB9B8F]/40",
        dot: "bg-[#FB9B8F]",
    },
    {
        icon: Brain,
        title: "AI & Automation",
        desc: "Leveraging machine learning and computer vision for real-world geospatial and threat intelligence.",
        tags: ["Computer Vision", "Geospatial AI", "Machine Learning", "TensorFlow"],
        gradient: "from-[#FDC3A1]/10 via-[#FFF7CD]/5 to-transparent",
        iconBg: "bg-[#FDC3A1]/10 border-[#FDC3A1]/20 text-[#FDC3A1]",
        borderHover: "hover:border-[#FDC3A1]/40",
        dot: "bg-[#FDC3A1]",
    },
];

const marqueeRow1 = [
    "Zero Trust Architecture", "Cloud Security", "Cybersecurity", "React JS",
    "Full-Stack Dev", "Machine Learning", "Computer Vision", "Geospatial AI",
    "Java", "TensorFlow", "Secure Web Gateways", "Python",
];
const marqueeRow2 = [
    "PostGIS", "Google Earth Engine", "ZTCA — Global Certification", "Flask",
    "Data Structures", "SQL", "Linux", "Anomaly Detection",
    "Enterprise Security", "Access Control", "Threat Prevention", "HTML/CSS/JS",
];

const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.94 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        scale: 1,
        transition: {
            delay: i * 0.12,
            duration: 0.7,
            ease: [0.16, 1, 0.3, 1],
            type: "spring",
            stiffness: 120,
            damping: 18,
        },
    }),
};

export default function Services() {
    return (
        <section id="services" className="py-12 overflow-hidden">
            {/* Header */}
            <div className="max-w-6xl mx-auto px-6 mb-16">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-xs text-[var(--muted)] uppercase tracking-widest font-medium mb-4"
                >
                    What I Do
                </motion.p>
                <AnimatedText
                    text="Areas of Expertise"
                    className="text-4xl sm:text-5xl font-black text-[var(--foreground)] tracking-tight"
                    tag="h2"
                    delay={0.05}
                />
            </div>

            {/* Cards */}
            <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-5 mb-20">
                {services.map((s, i) => (
                    <motion.div
                        key={s.title}
                        custom={i}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: "-5%" }}
                        variants={cardVariants}
                        whileHover={{ y: -8, transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] } }}
                        className={`card-hover group relative p-7 rounded-2xl border border-[var(--card-border)] bg-gradient-to-br ${s.gradient} ${s.borderHover} transition-colors duration-300 overflow-hidden`}
                    >
                        {/* Animated bg circle */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-white/5 group-hover:scale-150 group-hover:opacity-50 transition-all duration-700 ease-out" />

                        <div className={`mb-5 w-11 h-11 rounded-xl border flex items-center justify-center ${s.iconBg}`}>
                            <s.icon size={21} />
                        </div>

                        <h3 className="text-base font-bold text-[var(--foreground)] mb-2.5">
                            {s.title}
                        </h3>
                        <p className="text-sm text-[var(--muted)] leading-relaxed mb-6">
                            {s.desc}
                        </p>

                        <div className="flex flex-wrap gap-2">
                            {s.tags.map((tag) => (
                                <span
                                    key={tag}
                                    className="text-xs px-2.5 py-1 rounded-full bg-[var(--background)] border border-[var(--card-border)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--foreground)] transition-all duration-200"
                                >
                                    {tag}
                                </span>
                            ))}
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* ——————————— DUAL MARQUEE ——————————— */}
            <div className="flex flex-col gap-4">
                <Marquee items={marqueeRow1} direction="left" speed={30} />
                <Marquee items={marqueeRow2} direction="right" speed={25} />
            </div>
        </section>
    );
}
