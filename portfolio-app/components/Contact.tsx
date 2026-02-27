"use client";

import { motion } from "framer-motion";
import { Mail, Linkedin, Phone, ArrowUpRight } from "lucide-react";
import AnimatedText from "./AnimatedText";

const contactItems = [
    {
        icon: Mail,
        label: "Email",
        value: "rgyamuna05@gmail.com",
        href: "mailto:rgyamuna05@gmail.com",
        colorClass: "text-[#F57799]",
        bg: "bg-[#F57799]/10 border-[#F57799]/20",
        hoverBorder: "hover:border-[#F57799]/50",
    },
    {
        icon: Linkedin,
        label: "LinkedIn",
        value: "/in/yamunarani-rg",
        href: "https://www.linkedin.com/in/yamunarani-rg/",
        colorClass: "text-[#FB9B8F]",
        bg: "bg-[#FB9B8F]/10 border-[#FB9B8F]/20",
        hoverBorder: "hover:border-[#FB9B8F]/50",
    },
    {
        icon: Phone,
        label: "Phone",
        value: "+91-8838515556",
        href: "tel:+918838515556",
        colorClass: "text-[#FDC3A1]",
        bg: "bg-[#FDC3A1]/10 border-[#FDC3A1]/20",
        hoverBorder: "hover:border-[#FDC3A1]/50",
    },
];

export default function Contact() {
    return (
        <section id="contact" className="py-12 px-6 max-w-6xl mx-auto">
            {/* Heading */}
            <div className="text-center mb-16">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                    className="text-xs text-[var(--muted)] uppercase tracking-widest font-medium mb-5"
                >
                    Get in Touch
                </motion.p>
                <div className="flex justify-center">
                    <AnimatedText
                        text="Let's Build Something"
                        className="text-4xl sm:text-5xl lg:text-6xl font-black text-[var(--foreground)] tracking-tight justify-center"
                        tag="h2"
                        delay={0.05}
                    />
                </div>
                <div className="flex justify-center">
                    <AnimatedText
                        text="Together."
                        className="text-4xl sm:text-5xl lg:text-6xl font-black text-[var(--accent)] tracking-tight justify-center"
                        tag="h2"
                        delay={0.3}
                    />
                </div>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.5 }}
                    className="text-[var(--muted)] text-lg max-w-lg mx-auto mt-6"
                >
                    Open to internships, collaborations, and exciting opportunities in
                    cybersecurity and AI development.
                </motion.p>
            </div>

            {/* Contact Cards */}
            <div className="grid sm:grid-cols-3 gap-4 mb-10">
                {contactItems.map((item, i) => (
                    <motion.a
                        key={item.label}
                        href={item.href}
                        target={item.label === "LinkedIn" ? "_blank" : undefined}
                        rel="noreferrer"
                        initial={{ opacity: 0, y: 40, scale: 0.93 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{
                            delay: i * 0.1,
                            duration: 0.6,
                            ease: [0.16, 1, 0.3, 1],
                        }}
                        whileHover={{ y: -8 }}
                        className={`group flex flex-col items-center p-7 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] ${item.hoverBorder} transition-all duration-300`}
                    >
                        <motion.div
                            whileHover={{ rotate: [0, -10, 10, 0], scale: 1.15 }}
                            transition={{ duration: 0.3 }}
                            className={`w-12 h-12 rounded-xl border ${item.bg} flex items-center justify-center mb-4 ${item.colorClass}`}
                        >
                            <item.icon size={22} />
                        </motion.div>
                        <div className="text-xs text-[var(--muted)] uppercase tracking-wider mb-1 font-medium">
                            {item.label}
                        </div>
                        <div className={`text-sm font-bold text-[var(--foreground)] text-center flex items-center gap-1 group-hover:${item.colorClass} transition-colors`}>
                            {item.value}
                            <ArrowUpRight
                                size={12}
                                className="opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200"
                            />
                        </div>
                    </motion.a>
                ))}
            </div>

            {/* Primary CTA */}
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.4 }}
                className="flex justify-center"
            >
                <motion.a
                    href="mailto:rgyamuna05@gmail.com"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="group flex items-center gap-3 px-8 py-4 bg-[var(--foreground)] text-[var(--background)] rounded-2xl font-black text-base shadow-2xl animate-pulse-glow"
                >
                    <Mail size={18} />
                    Send Me an Email
                    <ArrowUpRight
                        size={16}
                        className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200"
                    />
                </motion.a>
            </motion.div>
        </section>
    );
}
