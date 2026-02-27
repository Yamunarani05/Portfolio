"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
    ArrowLeft,
    Shield,
    Calendar,
    CheckCircle2,
    Award,
    Building2,
    ExternalLink,
} from "lucide-react";
import AnimatedText from "@/components/AnimatedText";

const timeline = [
    {
        title: "Onboarding & Foundations",
        weeks: "Weeks 1–2",
        items: [
            "Introduction to Zero Trust Security Model",
            "Overview of Zscaler platform architecture",
            "Cloud security fundamentals and compliance",
        ],
    },
    {
        title: "Hands-On Implementation",
        weeks: "Weeks 3–5",
        items: [
            "Configured Zscaler Internet Access (ZIA) policies",
            "Implemented access control rules and URL filtering",
            "Studied Secure Web Gateway configuration",
        ],
    },
    {
        title: "Advanced Concepts & Zero Trust",
        weeks: "Weeks 6–8",
        items: [
            "Deep dive into Zero Trust Architecture (ZTA)",
            "Threat prevention and SSL inspection best practices",
            "Enterprise cybersecurity compliance frameworks",
        ],
    },
    {
        title: "Certification & Wrap-Up",
        weeks: "Weeks 9–10",
        items: [
            "Prepared for ZTCA global certification exam",
            "Earned Zscaler Zero Trust Associate (ZTCA) — Global Certification",
            "Documented key learnings and best practices",
        ],
    },
];

const skills = [
    "Zero Trust Architecture",
    "Secure Web Gateways",
    "Access Control",
    "Threat Prevention",
    "SSL Inspection",
    "URL Filtering",
    "Cloud Security Posture",
    "Compliance Frameworks",
];

export default function InternshipPage() {
    return (
        <main className="min-h-screen pt-24 pb-20 px-6 max-w-5xl mx-auto">
            {/* Back button */}
            <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className="mb-12"
            >
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors font-medium group"
                >
                    <ArrowLeft
                        size={16}
                        className="group-hover:-translate-x-1 transition-transform"
                    />
                    Back to Home
                </Link>
            </motion.div>

            {/* Hero */}
            <div className="mb-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="flex items-center gap-3 mb-5"
                >
                    <motion.div
                        whileHover={{ rotate: [0, -10, 10, 0], scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-xl shadow-violet-500/30"
                    >
                        Z
                    </motion.div>
                    <div>
                        <div className="text-sm text-[var(--muted)] font-medium">
                            Internship at
                        </div>
                        <div className="text-lg font-black text-[var(--foreground)]">
                            Zscaler
                        </div>
                    </div>
                </motion.div>

                <AnimatedText
                    text="Cloud Security Internship"
                    className="text-4xl sm:text-5xl lg:text-6xl font-black text-[var(--foreground)] tracking-tight"
                    delay={0.1}
                />

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 0.6 }}
                    className="flex flex-wrap items-center gap-4 mt-6"
                >
                    <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-medium">
                        <Calendar size={14} />
                        April – June 2025
                    </span>
                    <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium">
                        <CheckCircle2 size={14} />
                        10 Weeks Completed
                    </span>
                    <span className="flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
                        <Building2 size={14} />
                        Virtual Internship
                    </span>
                </motion.div>
            </div>

            {/* Overview */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="mb-16 p-8 rounded-3xl border border-[var(--card-border)] bg-[var(--card-bg)] relative overflow-hidden"
            >
                <div className="absolute top-0 right-0 w-64 h-64 bg-violet-500/5 rounded-full blur-3xl" />
                <div className="relative">
                    <h2 className="text-xl font-black text-[var(--foreground)] mb-4">
                        Overview
                    </h2>
                    <p className="text-[var(--muted)] leading-relaxed mb-6">
                        Completed a 10-week Zero Trust Cloud Security Virtual Internship
                        with <strong className="text-[var(--foreground)]">Zscaler</strong>,
                        supported by the{" "}
                        <strong className="text-[var(--foreground)]">
                            National Internship Portal (AICTE/EduSkills)
                        </strong>
                        . Gained foundational knowledge of cloud security, Zero Trust
                        Architecture, secure web gateways, access control, and enterprise
                        cybersecurity best practices.
                    </p>
                    <p className="text-[var(--muted)] leading-relaxed">
                        The program culminated in earning the{" "}
                        <strong className="text-[var(--foreground)]">
                            Zscaler Zero Trust Associate (ZTCA) — Global Certification
                        </strong>
                        , demonstrating proficiency in ZTA principles and
                        Zscaler platform capabilities.
                    </p>
                </div>
            </motion.div>

            {/* Timeline */}
            <div className="mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-2xl font-black text-[var(--foreground)] mb-8"
                >
                    Internship Timeline
                </motion.h2>
                <div className="relative">
                    {/* Vertical line */}
                    <div className="absolute left-5 top-2 bottom-2 w-px bg-gradient-to-b from-violet-500/40 via-[var(--card-border)] to-transparent" />

                    <div className="flex flex-col gap-8">
                        {timeline.map((phase, i) => (
                            <motion.div
                                key={phase.title}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: i * 0.1,
                                    duration: 0.6,
                                    ease: [0.16, 1, 0.3, 1],
                                }}
                                className="relative pl-14"
                            >
                                {/* Dot */}
                                <div className="absolute left-3.5 top-1.5 w-3 h-3 rounded-full bg-violet-500 border-2 border-[var(--background)] shadow-sm" />

                                <div className="p-6 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] hover:border-violet-500/30 transition-colors duration-300">
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className="text-xs px-2.5 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 font-medium">
                                            {phase.weeks}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-[var(--foreground)] mb-3">
                                        {phase.title}
                                    </h3>
                                    <ul className="flex flex-col gap-2">
                                        {phase.items.map((item) => (
                                            <li
                                                key={item}
                                                className="flex items-start gap-2 text-sm text-[var(--muted)]"
                                            >
                                                <CheckCircle2
                                                    size={14}
                                                    className="text-emerald-500 mt-0.5 shrink-0"
                                                />
                                                {item}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Skills Gained */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="mb-16 p-8 rounded-3xl border border-[var(--card-border)] bg-[var(--card-bg)]"
            >
                <h2 className="text-xl font-black text-[var(--foreground)] mb-6">
                    Skills Gained
                </h2>
                <div className="flex flex-wrap gap-3">
                    {skills.map((skill, i) => (
                        <motion.span
                            key={skill}
                            initial={{ opacity: 0, scale: 0.7 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.05, type: "spring", stiffness: 200 }}
                            className="text-sm px-4 py-2 rounded-xl bg-violet-500/10 border border-violet-500/20 text-violet-400 font-medium"
                        >
                            {skill}
                        </motion.span>
                    ))}
                </div>
            </motion.div>

            {/* Certificate */}
            <div className="mb-16">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-2xl font-black text-[var(--foreground)] mb-2"
                >
                    Certificate
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-[var(--muted)] text-sm mb-6"
                >
                    Zscaler Zero Trust Cloud Security Virtual Internship — Issued by
                    AICTE/EduSkills & Zscaler
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 40, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="rounded-3xl border border-[var(--card-border)] bg-[var(--card-bg)] overflow-hidden relative group"
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-[var(--background)] via-transparent to-transparent opacity-30 pointer-events-none z-10" />
                    <div className="relative aspect-[4/3] sm:aspect-[3/2] w-full">
                        <Image
                            src="/certificate.jpg"
                            alt="Zscaler ZTCA Global Certificate — Yamunarani RG"
                            fill
                            className="object-contain p-4 sm:p-8"
                        />
                    </div>
                </motion.div>
            </div>

            {/* ZTCA Badge */}
            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="p-8 rounded-3xl border border-violet-500/30 bg-gradient-to-br from-violet-500/10 to-indigo-500/5 relative overflow-hidden text-center"
            >
                <div className="absolute top-0 right-0 w-40 h-40 bg-violet-500/10 rounded-full blur-3xl" />
                <div className="relative flex flex-col items-center">
                    <motion.div
                        animate={{ rotate: [0, 5, -5, 5, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="mb-5"
                    >
                        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-xl shadow-violet-500/30 animate-pulse-glow">
                            <Shield size={40} className="text-white" />
                        </div>
                    </motion.div>

                    <h3 className="text-xl font-black text-[var(--foreground)] mb-1">
                        ZTCA — Zscaler Zero Trust Associate
                    </h3>
                    <p className="text-sm text-[var(--muted)] mb-2">
                        Global Certification
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                        <Award size={14} className="text-violet-400" />
                        <span className="text-xs text-violet-400 font-medium">
                            Global Certification · Issued by Zscaler • 2025
                        </span>
                    </div>
                </div>
            </motion.div>

            {/* Back home */}
            <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="mt-16 text-center"
            >
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[var(--foreground)] text-[var(--background)] rounded-xl font-bold text-sm hover:opacity-80 transition-opacity"
                >
                    <ArrowLeft size={16} />
                    Back to Home
                </Link>
            </motion.div>
        </main>
    );
}
