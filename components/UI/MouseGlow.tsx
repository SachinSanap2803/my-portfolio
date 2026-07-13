"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

export default function MouseGlow() {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const x = useSpring(mouseX, {
        damping: 25,
        stiffness: 150,
    });

    const y = useSpring(mouseY, {
        damping: 25,
        stiffness: 150,
    });

    useEffect(() => {
        const move = (e: MouseEvent) => {
            mouseX.set(e.clientX - 150);
            mouseY.set(e.clientY - 150);
        };

        window.addEventListener("mousemove", move);

        return () => window.removeEventListener("mousemove", move);
    }, [mouseX, mouseY]);

    return (
        <motion.div
            style={{
                x,
                y,
            }}
            className="pointer-events-none fixed z-0 h-[300px] w-[300px] rounded-full bg-cyan-400/10 blur-[120px]"
        />
    );
}