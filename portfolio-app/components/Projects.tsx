"use client";

import { motion } from "framer-motion";
import { GitBranch, Layers, Github, ArrowUpRight } from "lucide-react";
import AnimatedText from "./AnimatedText";

const projects = [
    {
        number: "01",
        title: "AI-Powered Forest Land Rights System",
        category: "Geospatial AI & Computer Vision",
        year: "2025 — Present",
        desc: "A geospatial AI platform using topographical data and satellite imagery to forecast land ownership and classification for automated proof of occupancy under the Forest Rights Act.",
        stack: ["PostGIS", "TensorFlow", "Google Earth Engine", "Python", "React.js"],
        gradient: "from-emerald-500/10 to-transparent",
        accent: "emerald",
        borderHover: "hover:border-emerald-500/30",
        github: "https://github.com/Yamunarani05",
        features: [
            "Geospatial AI with satellite imagery analysis",
            "Computer vision pipeline for FRA claims automation",
            "Change detection for land classification",
        ],
    },
    {
        number: "02",
        title: "AI-Based Threat Detection System",
        category: "Real-time ML & Zscaler Integration",
        year: "2024 — 2025",
        desc: "A cybersecurity system using machine learning to detect network threats in real-time, incorporating Zscaler Zero Trust concepts for secure access simulation and anomaly detection.",
        stack: ["Python", "Flask", "Machine Learning", "Zscaler", "SQL"],
        gradient: "from-violet-500/10 to-transparent",
        accent: "violet",
        borderHover: "hover:border-violet-500/30",
        github: "https://github.com/Yamunarani05",
        features: [
            "Real-time network threat detection",
            "Zscaler Zero Trust secure access simulation",
            "Flask dashboard for alert visualization",
        ],
    },
];

const accentStyles: Record<string, { text: string; chip: string; dot: string }> = {
    emerald: {
        text: "text-emerald-400",
        chip: "bg-emerald-500/10 border-emerald-500/20 text-emerald-400",
        dot: "bg-emerald-500",
    },
    violet: {
        text: "text-violet-400",
        chip: "bg-violet-500/10 border-violet-500/20 text-violet-400",
        dot: "bg-violet-500",
    },
};

export default function Projects() {
    return (
        <section id="projects" className="py-12 px-6 max-w-6xl mx-auto">
            {/* Header */}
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
                    Case Studies
                </motion.p>
                <AnimatedText
                    text="Featured Projects"
                    className="text-4xl sm:text-5xl font-black text-[var(--foreground)] tracking-tight"
                    tag="h2"
                    delay={0.05}
                />
            </motion.div>

            <div className="flex flex-col gap-6">
                {projects.map((p, i) => {
                    const a = accentStyles[p.accent];
                    return (
                        <motion.div
                            key={p.title}
                            initial={{ opacity: 0, y: 80 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: "-5%" }}
                            transition={{
                                duration: 0.9,
                                delay: i * 0.1,
                                ease: [0.16, 1, 0.3, 1],
                            }}
                            className={`group card-hover relative rounded-3xl border border-[var(--card-border)] bg-gradient-to-br ${p.gradient} ${p.borderHover} transition-colors duration-300 overflow-hidden`}
                        >
                            {/* Decorative glow */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-white/5 group-hover:scale-150 group-hover:opacity-70 transition-all duration-700 ease-out" />

                            {/* GitHub Hover Overlay */}
                            <a
                                href={p.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-black/70 backdrop-blur-sm rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-400 ease-out"
                            >
                                <motion.div
                                    initial={false}
                                    className="flex flex-col items-center gap-3"
                                >
                                    <div className={`w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center`}>
                                        <Github size={28} className="text-white" />
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-white font-bold text-lg">Open in GitHub</span>
                                        <ArrowUpRight size={18} className="text-white" />
                                    </div>
                                    <span className="text-white/50 text-xs font-medium">Click to view source code</span>
                                </motion.div>
                            </a>

                            <div className="relative p-8 sm:p-12">
                                <div className="flex flex-col lg:flex-row gap-10">
                                    {/* Left */}
                                    <div className="flex-1">
                                        {/* Number + category */}
                                        <div className="flex items-start gap-5 mb-5">
                                            <span className="text-6xl font-black text-[var(--card-border)] select-none leading-none">
                                                {p.number}
                                            </span>
                                            <div className="pt-2">
                                                <span className={`text-xs font-semibold uppercase tracking-wider ${a.text}`}>
                                                    {p.category}
                                                </span>
                                                <div className="text-xs text-[var(--muted)] mt-0.5">{p.year}</div>
                                            </div>
                                        </div>

                                        <h3 className="text-2xl sm:text-3xl font-black text-[var(--foreground)] mb-4 leading-tight">
                                            {p.title}
                                        </h3>
                                        <p className="text-[var(--muted)] text-base leading-relaxed mb-6">
                                            {p.desc}
                                        </p>

                                        {/* Stack */}
                                        <div className="flex flex-wrap gap-2 mb-6">
                                            {p.stack.map((tech, ti) => (
                                                <motion.span
                                                    key={tech}
                                                    initial={{ opacity: 0, scale: 0.8 }}
                                                    whileInView={{ opacity: 1, scale: 1 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: ti * 0.05, type: "spring", stiffness: 200 }}
                                                    whileHover={{ scale: 1.08 }}
                                                    className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full bg-[var(--background)] border border-[var(--card-border)] text-[var(--muted)] font-medium"
                                                >
                                                    <Layers size={9} />
                                                    {tech}
                                                </motion.span>
                                            ))}
                                        </div>

                                        {/* GitHub Button */}
                                        <motion.a
                                            href={p.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            className={`inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl border ${a.chip} font-bold text-sm hover:opacity-90 transition-opacity`}
                                        >
                                            <Github size={16} />
                                            View Code
                                            <ArrowUpRight size={14} />
                                        </motion.a>
                                    </div>

                                    {/* Right: features */}
                                    <div className="lg:w-68 xl:w-76">
                                        <div className="text-xs text-[var(--muted)] uppercase tracking-widest font-medium mb-4">
                                            Key Features
                                        </div>
                                        <ul className="flex flex-col gap-3">
                                            {p.features.map((f, fi) => (
                                                <motion.li
                                                    key={f}
                                                    initial={{ opacity: 0, x: 20 }}
                                                    whileInView={{ opacity: 1, x: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{ delay: 0.2 + fi * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                                                    className="flex items-start gap-3"
                                                >
                                                    <GitBranch size={13} className={`mt-0.5 shrink-0 ${a.text}`} />
                                                    <span className="text-sm text-[var(--muted)] leading-relaxed">{f}</span>
                                                </motion.li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    );
                })}
            </div>
        </section>
    );
}
