"use client";

import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

type Props = {
    title: string;
    subtitle: string;
    year: string;
    description: string;
};

export default function AchievementCard({
    title,
    subtitle,
    year,
    description,
}: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ x: 10 }}
            transition={{ duration: 0.5 }}
            className="relative pl-16"
        >
            {/* Timeline */}

            <div className="absolute left-6 top-0 h-full w-[2px] bg-gradient-to-b from-cyan-400 via-cyan-500/30 to-transparent" />

            {/* Timeline Node */}

            <div className="absolute left-0 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/60 bg-slate-900 shadow-[0_0_30px_rgba(34,211,238,0.35)]">

                <Trophy
                    size={20}
                    className="text-cyan-400"
                />

            </div>

            {/* Card */}

            <div
                className="
                    group
                    relative
                    overflow-hidden
                    rounded-3xl
                    border
                    border-slate-800
                    bg-slate-900/40
                    p-8
                    backdrop-blur-xl
                    transition-all
                    duration-300
                    hover:border-cyan-400/40
                    hover:shadow-[0_20px_60px_rgba(34,211,238,0.15)]
                "
            >
                {/* Top Accent */}

                <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-cyan-400 via-sky-400 to-cyan-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                {/* Header */}

                <div className="flex flex-wrap items-start justify-between gap-4">

                    <div>

                        <h3 className="text-2xl font-bold transition-colors duration-300 group-hover:text-cyan-400">
                            {title}
                        </h3>

                        <p className="mt-3 text-lg font-medium text-cyan-400">
                            {subtitle}
                        </p>

                    </div>

                    <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300">
                        {year}
                    </span>

                </div>

                {/* Description */}

                <p className="mt-6 leading-8 text-gray-400">
                    {description}
                </p>
            </div>
        </motion.div>
    );
}