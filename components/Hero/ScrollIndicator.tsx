"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function ScrollIndicator() {
    return (
        <motion.a
            href="#about"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{
                delay: 2,
                duration: 0.8,
            }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
            <div className="flex flex-col items-center gap-2">
                <div className="flex h-12 w-7 justify-center rounded-full border border-slate-600">
                    <motion.div
                        animate={{
                            y: [5, 18, 5],
                        }}
                        transition={{
                            duration: 1.5,
                            repeat: Infinity,
                        }}
                        className="mt-2 h-2 w-2 rounded-full bg-cyan-400"
                    />
                </div>

                <ChevronDown className="animate-bounce text-cyan-400" />
            </div>
        </motion.a>
    );
}