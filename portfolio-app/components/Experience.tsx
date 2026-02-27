"use client";

import { motion } from "framer-motion";
import { Building2, Calendar, CheckCircle2, ExternalLink } from "lucide-react";
import AnimatedText from "./AnimatedText";

const highlights = [
    {
        title: "Zero Trust Architecture",
        desc: "Gained foundational knowledge of cloud security principles and ZTA frameworks.",
    },
    {
        title: "Secure Web Gateways",
        desc: "Learned access control, threat prevention, and secure web gateway configuration.",
    },
    {
        title: "Enterprise Cybersecurity",
        desc: "Developed deep understanding of enterprise security best practices and compliance.",
    },
];

const tags = [
    "Zero Trust Architecture",
    "Secure Web Gateways",
    "Access Control",
    "Threat Prevention",
    "Enterprise Security",
    "Cloud Security",
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, x: -30 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
    },
};

export default function Experience() {
    return (
        <section id="experience" className="py-12 px-6 max-w-6xl mx-auto">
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
                    Work Experience
                </motion.p>
                <AnimatedText
                    text="Where I've Worked"
                    className="text-4xl sm:text-5xl font-black text-[var(--foreground)] tracking-tight"
                    tag="h2"
                    delay={0.05}
                />
            </motion.div>

            {/* Experience Card */}
            <motion.div
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-5%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="card-hover relative rounded-3xl border border-[var(--card-border)] bg-[var(--card-bg)] overflow-hidden group"
            >
                {/* Animated glow BG */}
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-500/5 rounded-full blur-3xl pointer-events-none group-hover:opacity-70 transition-opacity duration-700" />
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl pointer-events-none" />

                <div className="relative p-8 sm:p-12">
                    {/* Header row */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-10">
                        <div className="flex items-center gap-5">
                            <motion.div
                                whileHover={{ rotate: [0, -10, 10, 0], scale: 1.05 }}
                                transition={{ duration: 0.4 }}
                                className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-xl shadow-violet-500/30"
                            >
                                Z
                            </motion.div>
                            <div>
                                <h3 className="text-xl font-black text-[var(--foreground)]">Zscaler</h3>
                                <p className="text-sm text-[var(--muted)] font-medium">Cloud Security Intern</p>
                            </div>
                        </div>
                        <motion.div
                            whileHover={{ scale: 1.05 }}
                            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium self-start sm:self-auto"
                        >
                            <Calendar size={14} />
                            April – June 2025
                        </motion.div>
                    </div>

                    {/* Highlights */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid sm:grid-cols-3 gap-6 mb-10"
                    >
                        {highlights.map((h) => (
                            <motion.div key={h.title} variants={itemVariants} className="flex gap-3">
                                <motion.div
                                    whileHover={{ scale: 1.2, rotate: 5 }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                >
                                    <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 shrink-0" />
                                </motion.div>
                                <div>
                                    <div className="font-bold text-sm text-[var(--foreground)] mb-1">{h.title}</div>
                                    <div className="text-xs text-[var(--muted)] leading-relaxed">{h.desc}</div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                        {tags.map((tag, i) => (
                            <motion.span
                                key={tag}
                                initial={{ opacity: 0, scale: 0.7 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.06, type: "spring", stiffness: 200 }}
                                whileHover={{ scale: 1.05 }}
                                className="text-xs px-3 py-1.5 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 font-medium cursor-default"
                            >
                                {tag}
                            </motion.span>
                        ))}
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
