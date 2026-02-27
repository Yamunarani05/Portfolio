"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function CustomCursor() {
    const [pos, setPos] = useState({ x: -100, y: -100 });
    const [trail, setTrail] = useState({ x: -100, y: -100 });
    const [clicked, setClicked] = useState(false);
    const [hovering, setHovering] = useState(false);

    useEffect(() => {
        const moveCursor = (e: MouseEvent) => {
            setPos({ x: e.clientX, y: e.clientY });
        };

        const handleClick = () => {
            setClicked(true);
            setTimeout(() => setClicked(false), 300);
        };

        const handleHoverIn = (e: Event) => {
            const target = e.target as HTMLElement;
            if (
                target.closest("a") ||
                target.closest("button") ||
                target.closest("[data-hover]")
            ) {
                setHovering(true);
            }
        };

        const handleHoverOut = () => setHovering(false);

        document.addEventListener("mousemove", moveCursor);
        document.addEventListener("click", handleClick);
        document.addEventListener("mouseover", handleHoverIn);
        document.addEventListener("mouseout", handleHoverOut);

        return () => {
            document.removeEventListener("mousemove", moveCursor);
            document.removeEventListener("click", handleClick);
            document.removeEventListener("mouseover", handleHoverIn);
            document.removeEventListener("mouseout", handleHoverOut);
        };
    }, []);

    // Trail effect using spring
    useEffect(() => {
        let frame: number;
        const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
        let tx = trail.x;
        let ty = trail.y;

        const animate = () => {
            tx = lerp(tx, pos.x, 0.12);
            ty = lerp(ty, pos.y, 0.12);
            setTrail({ x: tx, y: ty });
            frame = requestAnimationFrame(animate);
        };

        frame = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(frame);
    }, [pos]);

    return (
        <>
            {/* Trailing dot */}
            <div
                className="fixed pointer-events-none z-[9999] mix-blend-difference"
                style={{
                    left: trail.x - 20,
                    top: trail.y - 20,
                    width: 40,
                    height: 40,
                    borderRadius: "50%",
                    background: "rgba(255,255,255,0.15)",
                    border: "1px solid rgba(255,255,255,0.3)",
                    transition: "width 0.2s ease, height 0.2s ease, opacity 0.2s ease",
                    transform: hovering ? "scale(1.6)" : clicked ? "scale(0.6)" : "scale(1)",
                    willChange: "transform, left, top",
                }}
            />
            {/* Sharp dot */}
            <div
                className="fixed pointer-events-none z-[10000]"
                style={{
                    left: pos.x - 4,
                    top: pos.y - 4,
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "var(--accent)",
                    transform: clicked ? "scale(0)" : "scale(1)",
                    transition: "transform 0.15s ease",
                    willChange: "left, top",
                }}
            />
        </>
    );
}
