"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroImage() {
    return (
        <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
                duration: 0.8,
                delay: 0.3,
                ease: "easeOut",
            }}
            className="relative flex h-[650px] items-center justify-center"
        >
            {/* Move everything upward */}
            <div className="relative -translate-y-24">
                {/* Main Glow */}
                <div className="absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/20 blur-[120px]" />

                {/* Ring 1 */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 35,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/20"
                />

                {/* Ring 2 */}
                <motion.div
                    animate={{ rotate: -360 }}
                    transition={{
                        duration: 50,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/10"
                />

                {/* Ring 3 */}
                <motion.div
                    animate={{ rotate: 360 }}
                    transition={{
                        duration: 65,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400/5"
                />

                {/* Image */}
                <motion.div
                    animate={{
                        y: [0, -15, 0],
                    }}
                    transition={{
                        duration: 4,
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                    className="relative z-10"
                >
                    <Image
                        src="/profile.jpg"
                        alt="Sachin Sanap"
                        width={420}
                        height={560}
                        priority
                        className="h-[560px] w-[420px] rounded-[220px] border-4 border-cyan-400 object-cover shadow-[0_0_80px_rgba(34,211,238,0.35)]"
                    />
                </motion.div>
            </div>
        </motion.div>
    );
}