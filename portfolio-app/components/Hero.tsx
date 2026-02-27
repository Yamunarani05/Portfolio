"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";
import { ArrowDownRight, Shield, MapPin, FileText } from "lucide-react";
import AnimatedText from "./AnimatedText";

const EASE = [0.16, 1, 0.3, 1] as const;

const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.12, duration: 0.8, ease: EASE },
    }),
};

export default function Hero() {
    const sectionRef = useRef<HTMLElement>(null);
    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end start"],
    });

    // Parallax transforms
    const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
    const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
    const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

    return (
        <section
            ref={sectionRef}
            id="hero"
            className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden"
        >
            {/* ————————————————————————————————
          ANIMATED MESH GRADIENT BACKGROUND
      ——————————————————————————————————— */}
            <motion.div
                style={{ y: bgY }}
                className="absolute inset-0 pointer-events-none"
                aria-hidden
            >
                {/* Blob 1 */}
                <div
                    className="absolute top-[-20%] left-[-10%] w-[70vw] h-[70vw] rounded-full opacity-[0.07] dark:opacity-[0.12]"
                    style={{
                        background:
                            "radial-gradient(circle, #F57799 0%, transparent 70%)",
                        animation: "mesh-move-1 18s ease-in-out infinite",
                    }}
                />
                {/* Blob 2 */}
                <div
                    className="absolute bottom-[-10%] right-[-15%] w-[60vw] h-[60vw] rounded-full opacity-[0.06] dark:opacity-[0.1]"
                    style={{
                        background:
                            "radial-gradient(circle, #FDC3A1 0%, transparent 70%)",
                        animation: "mesh-move-2 22s ease-in-out infinite",
                    }}
                />
                {/* Blob 3 */}
                <div
                    className="absolute top-[40%] left-[40%] w-[40vw] h-[40vw] rounded-full opacity-[0.05] dark:opacity-[0.08]"
                    style={{
                        background:
                            "radial-gradient(circle, #FB9B8F 0%, transparent 70%)",
                        animation: "mesh-move-3 14s ease-in-out infinite",
                    }}
                />
                {/* Grid overlay */}
                <div
                    className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
                    style={{
                        backgroundImage:
                            "linear-gradient(var(--card-border) 1px, transparent 1px), linear-gradient(90deg, var(--card-border) 1px, transparent 1px)",
                        backgroundSize: "60px 60px",
                    }}
                />
            </motion.div>

            {/* ————————————————————— */}
            {/*   MAIN CONTENT        */}
            {/* ————————————————————— */}
            <div className="relative w-full max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

                {/* LEFT: Text */}
                <motion.div style={{ y: textY, opacity }}>
                    {/* Location + status pill */}
                    <motion.div
                        custom={0}
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                        className="flex items-center gap-3 mb-8"
                    >
                        <MapPin size={13} className="text-[var(--muted)]" />
                        <span className="text-xs text-[var(--muted)] uppercase tracking-widest font-medium">
                            Tamil Nadu, India
                        </span>
                        <span className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-500 text-xs font-semibold px-3 py-1 rounded-full border border-emerald-500/20 ml-1">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                            Open to Work
                        </span>
                    </motion.div>

                    {/* Word-by-word headline */}
                    <div className="mb-6">
                        <AnimatedText
                            text="Yamunarani RG"
                            className="text-5xl sm:text-6xl lg:text-7xl font-black leading-none tracking-tight text-[var(--foreground)]"
                            delay={0.2}
                        />
                        <AnimatedText
                            text="IT Engineer."
                            className="text-4xl sm:text-5xl lg:text-[3.5rem] font-black leading-none tracking-tight text-[var(--accent)] mt-2"
                            delay={0.45}
                        />
                    </div>

                    {/* Sub-headline */}
                    <motion.p
                        custom={3}
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                        className="text-[var(--muted)] text-lg leading-relaxed mb-10 max-w-lg"
                    >
                        B.Tech IT Undergraduate specializing in{" "}
                        <strong className="text-[var(--foreground)] font-semibold">
                            Zero Trust Architecture
                        </strong>{" "}
                        and{" "}
                        <strong className="text-[var(--foreground)] font-semibold">
                            AI-driven Geospatial systems
                        </strong>
                        . Zscaler ZTCA — Global Certification.
                    </motion.p>

                    {/* CTA Buttons */}
                    <motion.div
                        custom={4}
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                        className="flex flex-wrap gap-4 mb-14"
                    >
                        {/* Primary — pulse glow */}
                        <a
                            href="#projects"
                            className="group relative flex items-center gap-2 px-7 py-3.5 bg-[var(--foreground)] text-[var(--background)] rounded-xl font-bold text-sm overflow-hidden animate-pulse-glow"
                        >
                            <span className="relative z-10 flex items-center gap-2">
                                View Projects
                                <ArrowDownRight
                                    size={16}
                                    className="group-hover:translate-x-1 group-hover:translate-y-1 transition-transform duration-200"
                                />
                            </span>
                        </a>

                        {/* Secondary */}
                        <a
                            href="#contact"
                            className="flex items-center gap-2 px-7 py-3.5 border border-[var(--card-border)] rounded-xl font-semibold text-sm text-[var(--foreground)] hover:bg-[var(--card-bg)] hover:border-[var(--foreground)] transition-all duration-300"
                        >
                            Contact Me
                        </a>
                    </motion.div>

                    {/* Stats row */}
                    <motion.div
                        custom={5}
                        initial="hidden"
                        animate="visible"
                        variants={fadeUp}
                        className="flex gap-8 border-t border-[var(--card-border)] pt-8"
                    >
                        {[
                            { label: "CGPA", value: "8.57" },
                            { label: "Projects", value: "2+" },
                            { label: "Certification", value: "Global" },
                        ].map((stat) => (
                            <div key={stat.label}>
                                <div className="text-2xl font-black text-[var(--foreground)]">
                                    {stat.value}
                                </div>
                                <div className="text-[11px] text-[var(--muted)] uppercase tracking-wider mt-0.5 font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* RIGHT: Photo */}
                <motion.div
                    style={{ y: imageY }}
                    initial={{ opacity: 0, x: 60, scale: 0.9 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    transition={{ duration: 1, ease: EASE, delay: 0.5 }}
                    className="flex justify-center md:justify-end"
                >
                    <div className="relative">
                        {/* Spinning accent ring */}
                        <div
                            className="absolute inset-0 rounded-full border-2 border-dashed border-[var(--accent)]/20 scale-[1.12] animate-spin-slow"
                            style={{ borderSpacing: "8px" }}
                        />

                        {/* Glow bloom */}
                        <div className="absolute inset-0 rounded-full bg-[var(--accent)] opacity-10 blur-3xl scale-110" />

                        {/* Floating Photo */}
                        <div className="animate-float relative w-72 h-72 sm:w-80 sm:h-80 lg:w-[22rem] lg:h-[22rem]">
                            <div className="w-full h-full rounded-full overflow-hidden border-2 border-[var(--accent)]/30 shadow-2xl img-zoom aspect-square">
                                <Image
                                    src="/profile-new.jpeg"
                                    alt="Yamunarani RG"
                                    fill
                                    className="object-cover object-top scale-100 rounded-full"
                                    priority
                                />
                            </div>
                        </div>

                        {/* ZTCA floating badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            transition={{ delay: 1.3, type: "spring", stiffness: 200 }}
                            className="animate-float-badge absolute -bottom-3 -left-6 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl px-4 py-3 shadow-2xl flex items-center gap-2.5"
                        >
                            <Shield size={17} className="text-[var(--accent)]" />
                            <div>
                                <div className="text-xs font-bold text-[var(--foreground)]">
                                    ZTCA — Global Cert
                                </div>
                                <div className="text-[10px] text-[var(--muted)]">
                                    Zscaler — 2025
                                </div>
                            </div>
                        </motion.div>

                        {/* Cloud Security badge */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0, x: -10 }}
                            animate={{ opacity: 1, scale: 1, x: 0 }}
                            transition={{ delay: 1.5, type: "spring", stiffness: 200 }}
                            className="animate-float-badge absolute top-6 -right-6 bg-[var(--accent)] text-white rounded-xl px-3.5 py-2 shadow-xl text-xs font-bold"
                            style={{ animationDelay: "1.5s" }}
                        >
                            Cloud Security
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
            >
                <span className="text-[10px] text-[var(--muted)] uppercase tracking-widest font-medium">
                    Scroll
                </span>
                <div className="w-px h-12 bg-gradient-to-b from-[var(--muted)] to-transparent" />
            </motion.div>
        </section>
    );
}
