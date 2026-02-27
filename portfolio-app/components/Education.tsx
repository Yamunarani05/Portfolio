"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCap, FileText, ExternalLink } from "lucide-react";
import AnimatedText from "./AnimatedText";

const techStack = [
    { label: "Java", category: "Backend" },
    { label: "React JS", category: "Frontend" },
    { label: "Python", category: "AI/ML" },
    { label: "SQL", category: "Database" },
    { label: "TensorFlow", category: "AI/ML" },
    { label: "HTML/CSS/JS", category: "Frontend" },
    { label: "Linux", category: "Systems" },
    { label: "PostGIS", category: "Geospatial" },
    { label: "Google Earth Engine", category: "Geospatial" },
    { label: "Flask", category: "Backend" },
    { label: "Data Structures", category: "CS Fundamentals" },
    { label: "Git", category: "Tools" },
];

const colorMap: Record<string, string> = {
    Backend: "bg-orange-500/10 border-orange-500/20 text-orange-400",
    Frontend: "bg-blue-500/10 border-blue-500/20 text-blue-400",
    "AI/ML": "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
    Database: "bg-yellow-500/10 border-yellow-500/20 text-yellow-400",
    Systems: "bg-red-500/10 border-red-500/20 text-red-400",
    Geospatial: "bg-teal-500/10 border-teal-500/20 text-teal-400",
    "CS Fundamentals": "bg-purple-500/10 border-purple-500/20 text-purple-400",
    Tools: "bg-pink-500/10 border-pink-500/20 text-pink-400",
};

export default function Education() {
    return (
        <section id="education" className="py-12 px-6 max-w-6xl mx-auto">
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mb-16"
            >
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-xs text-[var(--muted)] uppercase tracking-widest font-medium mb-4"
                >
                    Background
                </motion.p>
                <AnimatedText
                    text="Education"
                    className="text-4xl sm:text-5xl font-black text-[var(--foreground)] tracking-tight"
                    tag="h2"
                    delay={0.05}
                />
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-5">
                {/* Education Card */}
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: "-5%" }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] as const }}
                    className="card-hover lg:col-span-2 p-8 rounded-3xl border border-[var(--card-border)] bg-[var(--card-bg)] relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-40 h-40 bg-[#F57799]/5 rounded-full blur-3xl group-hover:opacity-70 transition-opacity duration-500" />
                    <div className="relative">
                        <div className="flex items-center gap-3 mb-6">
                            <motion.div
                                whileHover={{ rotate: 15, scale: 1.1 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400"
                            >
                                <GraduationCap size={20} />
                            </motion.div>
                            <span className="text-sm font-medium text-[var(--muted)]">Academic</span>
                        </div>

                        <h3 className="text-xl font-black text-[var(--foreground)] mb-1">
                            Bachelor of Technology
                        </h3>
                        <p className="text-[var(--muted)] text-sm mb-1">Information Technology</p>
                        <p className="text-[var(--foreground)] font-semibold mb-6">
                            K.S.Rangasamy College Of Technology – Tiruchengode
                        </p>

                        <div className="flex items-center gap-6">
                            <motion.div
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                                className="flex flex-col"
                            >
                                <span className="text-4xl font-black text-[var(--foreground)]">8.57</span>
                                <span className="text-xs text-[var(--muted)] uppercase tracking-wider mt-0.5">CGPA</span>
                            </motion.div>
                            <div className="w-px h-14 bg-[var(--card-border)]" />
                            <motion.div
                                initial={{ opacity: 0, x: -10 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4, duration: 0.5 }}
                                className="flex flex-col"
                            >
                                <span className="text-sm font-bold text-[var(--foreground)]">HSLC — 88%</span>
                                <span className="text-xs text-[var(--muted)] mt-0.5">Model School, Veerapandi</span>
                            </motion.div>
                        </div>
                    </div>
                </motion.div>



                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-5%" }}
                    transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] as const }}
                    className="lg:col-span-2 p-8 rounded-3xl border border-[var(--card-border)] bg-[var(--card-bg)]"
                >
                    <div className="text-xs text-[var(--muted)] uppercase tracking-widest font-medium mb-6">
                        Tech Stack
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {techStack.map((tech, i) => (
                            <motion.span
                                key={tech.label}
                                initial={{ opacity: 0, scale: 0.6, y: 10 }}
                                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: i * 0.05,
                                    type: "spring",
                                    stiffness: 200,
                                    damping: 15,
                                }}
                                whileHover={{ scale: 1.1, y: -3 }}
                                className={`text-sm px-4 py-2 rounded-xl border font-medium cursor-default ${colorMap[tech.category] || "bg-[var(--card-bg)] border-[var(--card-border)] text-[var(--muted)]"}`}
                            >
                                {tech.label}
                            </motion.span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
