"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

interface AnimatedTextProps {
    text: string;
    className?: string;
    delay?: number;
    once?: boolean;
    variant?: "word" | "char" | "line";
    tag?: "h1" | "h2" | "h3" | "p" | "span";
}

export default function AnimatedText({
    text,
    className = "",
    delay = 0,
    once = true,
    variant = "word",
    tag: Tag = "h2",
}: AnimatedTextProps) {
    const ref = useRef<HTMLElement>(null);
    const isInView = useInView(ref as React.RefObject<Element>, {
        once,
        margin: "-10% 0px",
    });

    const words = text.split(" ");

    const container = {
        hidden: {},
        visible: {
            transition: {
                staggerChildren: variant === "word" ? 0.07 : 0.03,
                delayChildren: delay,
            },
        },
    };

    const wordVariant = {
        hidden: { y: "120%", opacity: 0 },
        visible: {
            y: "0%",
            opacity: 1,
            transition: {
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
            },
        },
    };

    return (
        <motion.div
            ref={ref as React.RefObject<HTMLDivElement>}
            variants={container}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className={`overflow-hidden flex flex-wrap gap-x-[0.35em] gap-y-1 ${className}`}
            aria-label={text}
        >
            {words.map((word, i) => (
                <span key={i} className="overflow-hidden inline-block">
                    <motion.span
                        className="inline-block"
                        variants={wordVariant}
                    >
                        {word}
                    </motion.span>
                </span>
            ))}
        </motion.div>
    );
}
