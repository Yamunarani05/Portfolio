"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Download } from "lucide-react";

export default function ResumePage() {
    return (
        <div className="min-h-screen flex flex-col bg-[var(--background)]">
            {/* Slim Header — height ~56px */}
            <motion.header
                initial={{ y: -60, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="sticky top-0 z-40 bg-[var(--background)]/80 backdrop-blur-xl border-b border-[var(--card-border)]"
                style={{ height: "56px" }}
            >
                <div className="h-full max-w-6xl mx-auto px-6 flex items-center justify-between">
                    <Link
                        href="/"
                        className="flex items-center gap-2 text-sm text-[var(--muted)] hover:text-[var(--foreground)] transition-colors font-medium"
                    >
                        <ArrowLeft size={16} />
                        Back to Home
                    </Link>
                    <h1 className="text-sm font-bold text-[var(--foreground)] hidden sm:block">
                        Resume — Yamunarani RG
                    </h1>
                    <div className="flex items-center gap-3">
                        <a
                            href="/resume-full.jpg"
                            download="Yamunarani_RG_Resume.jpg"
                            className="flex items-center gap-2 px-4 py-2 bg-[var(--foreground)] text-[var(--background)] rounded-lg text-xs font-bold hover:opacity-80 transition-opacity"
                        >
                            <Download size={14} />
                            Download
                        </a>
                    </div>
                </div>
            </motion.header>

            {/* Resume Image Display */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="flex-1 w-full max-w-4xl mx-auto p-6 flex justify-center"
            >
                <div className="relative w-full border border-[var(--card-border)] rounded-2xl overflow-hidden shadow-2xl bg-white/5">
                    <Image
                        src="/resume-full.jpg"
                        alt="Yamunarani RG Resume"
                        width={1200}
                        height={1600}
                        className="w-full h-auto"
                        priority
                    />
                </div>
            </motion.div>

            {/* Floating Download FAB */}
            <motion.a
                href="/resume-full.jpg"
                download="Yamunarani_RG_Resume.jpg"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 200 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="fixed bottom-8 right-8 z-40 w-14 h-14 rounded-full bg-[var(--accent)] text-white flex items-center justify-center shadow-2xl shadow-[var(--accent)]/30 hover:shadow-[var(--accent)]/50 transition-shadow"
                title="Download Resume"
            >
                <Download size={22} />
            </motion.a>
        </div>
    );
}
