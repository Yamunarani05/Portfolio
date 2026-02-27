"use client";

import { Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
    return (
        <footer className="border-t border-[var(--card-border)] pt-12 pb-10 px-6">
            <div className="max-w-6xl mx-auto">
                {/* GitHub CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex justify-center mb-10"
                >
                    <motion.a
                        href="https://github.com/Yamunarani05"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        className="group flex items-center gap-3 px-8 py-4 rounded-2xl border border-[var(--card-border)] bg-[var(--card-bg)] hover:border-[var(--foreground)] transition-all duration-300 shadow-lg"
                    >
                        <Github size={22} className="text-[var(--foreground)]" />
                        <span className="font-bold text-[var(--foreground)] text-base">
                            Explore my full codebase on GitHub
                        </span>
                        <ArrowUpRight
                            size={18}
                            className="text-[var(--muted)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                        />
                    </motion.a>
                </motion.div>

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-[var(--accent)] flex items-center justify-center text-white font-bold text-xs">
                            YR
                        </div>
                        <p className="text-sm text-[var(--muted)]">
                            © 2025 Yamunarani RG. All rights reserved.
                        </p>
                    </div>
                    <div className="flex items-center gap-3">
                        <a
                            href="mailto:rgyamuna05@gmail.com"
                            aria-label="Email"
                            className="w-9 h-9 rounded-lg border border-[var(--card-border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--foreground)] transition-all duration-200"
                        >
                            <Mail size={15} />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/yamunarani-rg/"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="w-9 h-9 rounded-lg border border-[var(--card-border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--foreground)] transition-all duration-200"
                        >
                            <Linkedin size={15} />
                        </a>
                        <a
                            href="https://github.com/Yamunarani05"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="w-9 h-9 rounded-lg border border-[var(--card-border)] flex items-center justify-center text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--foreground)] transition-all duration-200"
                        >
                            <Github size={15} />
                        </a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
