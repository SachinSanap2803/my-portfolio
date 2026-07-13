"use client";

import { motion } from "framer-motion";
import { Award, CalendarDays, ExternalLink } from "lucide-react";

type Props = {
    title: string;
    issuer: string;
    date: string;
    credential: string;
};

export default function CertificationCard({
    title,
    issuer,
    date,
    credential,
}: Props) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            whileHover={{ y: -8 }}
            transition={{ duration: 0.5 }}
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

            {/* Icon */}

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10 transition-all duration-300 group-hover:scale-110 group-hover:bg-cyan-500/15">
                <Award
                    size={30}
                    className="text-cyan-400"
                />
            </div>

            {/* Title */}

            <h3 className="mt-6 text-2xl font-bold leading-snug transition-colors duration-300 group-hover:text-cyan-400">
                {title}
            </h3>

            {/* Issuer */}

            <p className="mt-3 text-lg font-medium text-cyan-400">
                {issuer}
            </p>

            {/* Date */}

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-4 py-2">
                <CalendarDays
                    size={16}
                    className="text-cyan-400"
                />

                <span className="text-sm text-gray-300">
                    {date}
                </span>
            </div>

            {/* Button */}

            <a
                href={credential}
                target="_blank"
                rel="noopener noreferrer"
                className="
                    mt-8
                    ml-4
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-cyan-500
                    px-5
                    py-3
                    font-semibold
                    text-slate-950
                    transition-all
                    duration-300
                    hover:scale-105
                    hover:bg-cyan-400
                "
            >
                View Credential

                <ExternalLink size={18} />
            </a>
        </motion.div>
    );
}