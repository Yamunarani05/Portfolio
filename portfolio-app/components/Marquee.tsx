"use client";

import { useRef, useEffect } from "react";

interface MarqueeProps {
    items: string[];
    speed?: number;
    direction?: "left" | "right";
    className?: string;
}

export default function Marquee({
    items,
    speed = 35,
    direction = "left",
    className = "",
}: MarqueeProps) {
    const trackRef = useRef<HTMLDivElement>(null);

    // Duplicate items for seamless loop
    const doubled = [...items, ...items, ...items];

    return (
        <div className={`overflow-hidden w-full ${className}`}>
            <div
                ref={trackRef}
                className="flex gap-4 w-max"
                style={{
                    animation: `marquee-${direction} ${speed}s linear infinite`,
                }}
            >
                {doubled.map((item, i) => (
                    <span
                        key={i}
                        data-hover
                        className="flex-shrink-0 px-4 py-2 rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] text-sm font-medium text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--foreground)] hover:bg-[var(--foreground)] hover:text-[var(--background)] transition-all duration-300 cursor-default select-none whitespace-nowrap"
                    >
                        {item}
                    </span>
                ))}
            </div>
        </div>
    );
}
