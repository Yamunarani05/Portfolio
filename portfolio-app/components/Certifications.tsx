"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Award, Shield, ExternalLink, CheckCircle2 } from "lucide-react";
import AnimatedText from "./AnimatedText";

const certifications = [
    {
        title: "Zscaler Zero Trust Associate (ZTCA)",
        issuer: "Zscaler",
        date: "2025",
        type: "Global Certification",
        image: "/ztca.jpg",
        description: "Demonstrated proficiency in Zero Trust Architecture (ZTA) principles and Zscaler platform capabilities, covering secure access, threat prevention, and cloud security postures.",
        tags: ["Zero Trust", "Cloud Security", "Zscaler", "Network Security"],
        link: "#",
    },
    {
        title: "Cloud Security Virtual Internship",
        issuer: "Zscaler (AICTE/EduSkills)",
        date: "2025",
        type: "Professional Certification",
        image: "/intern-certificate.jpg",
        description: "Completed an intensive virtual internship program focused on cloud security technologies, zero-trust principles, and enterprise-scale security policy implementation.",
        tags: ["Cloud Security", "Enterprise Security", "ZTNA", "Cybersecurity"],
        link: "#",
    },
];

export default function Certifications() {
    return (
        <section id="certifications" className="py-12 px-6 max-w-6xl mx-auto">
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
                    Credentials
                </motion.p>
                <AnimatedText
                    text="Certifications"
                    className="text-4xl sm:text-5xl font-black text-[var(--foreground)] tracking-tight"
                    tag="h2"
                    delay={0.05}
                />
            </motion.div>

            <div className="grid md:grid-cols-1 gap-8">
                {certifications.map((cert, i) => (
                    <motion.div
                        key={cert.title}
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: "-5%" }}
                        transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                        className="group relative rounded-3xl border border-[var(--card-border)] bg-[var(--card-bg)] overflow-hidden transition-all duration-300 hover:border-violet-500/30"
                    >
                        <div className="flex flex-col lg:flex-row">
                            {/* Image Part */}
                            <a
                                href={cert.image}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="lg:w-1/2 relative aspect-[4/3] sm:aspect-[3/2] lg:aspect-auto overflow-hidden bg-white/5 cursor-zoom-in group/img"
                            >
                                <Image
                                    src={cert.image}
                                    alt={cert.title}
                                    fill
                                    className="object-contain p-4 sm:p-8 transition-transform duration-300 ease-in-out group-hover/img:scale-105"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[var(--card-bg)] via-transparent to-transparent opacity-40 lg:hidden" />

                                {/* Overlay tip */}
                                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity bg-black/20 backdrop-blur-[2px]">
                                    <span className="px-4 py-2 bg-white text-black text-xs font-bold rounded-full shadow-lg">View Full Version</span>
                                </div>
                            </a>

                            {/* Content Part */}
                            <div className="lg:w-1/2 p-8 sm:p-12 flex flex-col justify-center relative">
                                <div className="absolute top-0 right-0 w-32 h-32 bg-violet-500/5 rounded-full blur-3xl group-hover:bg-violet-500/10 transition-colors duration-500" />

                                <div className="relative">
                                    <div className="flex items-center gap-3 mb-6">
                                        <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                                            <Shield size={20} />
                                        </div>
                                        <div>
                                            <p className="text-xs text-[var(--muted)] uppercase tracking-widest font-medium">
                                                {cert.type}
                                            </p>
                                            <p className="text-sm font-bold text-[var(--foreground)]">
                                                {cert.issuer}
                                            </p>
                                        </div>
                                    </div>

                                    <h3 className="text-2xl sm:text-3xl font-black text-[var(--foreground)] mb-4 leading-tight">
                                        {cert.title}
                                    </h3>

                                    <p className="text-[var(--muted)] text-base leading-relaxed mb-8">
                                        {cert.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mb-8">
                                        {cert.tags.map((tag) => (
                                            <span
                                                key={tag}
                                                className="text-[10px] sm:text-xs px-3 py-1 rounded-full bg-[var(--background)] border border-[var(--card-border)] text-[var(--muted)] font-bold uppercase tracking-wider"
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-4">
                                        <span className="flex items-center gap-2 text-emerald-400 font-bold text-sm">
                                            <CheckCircle2 size={16} />
                                            Active
                                        </span>
                                        <div className="w-1 h-1 rounded-full bg-[var(--card-border)]" />
                                        <span className="text-[var(--muted)] font-medium text-sm">
                                            Issued {cert.date}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            {/* ZTCA Badge / Specific detail */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="mt-12 p-8 rounded-3xl border border-violet-500/10 bg-violet-500/5 text-center"
            >
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20">
                        <Award size={24} className="text-white" />
                    </div>
                    <p className="text-[var(--muted)] text-sm max-w-2xl">
                        This certification validates technical skills in implementing Zscaler's cloud-native security platform to enable secure digital transformation.
                    </p>
                </div>
            </motion.div>
        </section>
    );
}
