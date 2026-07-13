"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";

type Props = {
    title: string;
    description: string;
    image: string;
    github: string;
    demo: string;
    tech: string[];
};

export default function ProjectCard({
    title,
    description,
    image,
    github,
    demo,
    tech,
}: Props) {
    return (
        <motion.article
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            whileHover={{ y: -10 }}
            transition={{
                duration: 0.5,
            }}
            className="
                group
                overflow-hidden
                rounded-3xl
                border
                border-slate-800
                bg-slate-900/50
                backdrop-blur-xl
                transition-all
                duration-500
                hover:border-cyan-400/40
                hover:shadow-[0_25px_60px_rgba(34,211,238,0.15)]
            "
        >
            {/* Image */}

            <div className="relative overflow-hidden">

                <Image
                    src={image}
                    alt={title}
                    width={900}
                    height={600}
                    className="
                        h-64
                        w-full
                        object-cover
                        transition-all
                        duration-700
                        group-hover:scale-110
                    "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/10 to-transparent opacity-70" />

                <div className="absolute right-5 top-5 rounded-full border border-white/10 bg-slate-900/80 p-3 backdrop-blur-lg opacity-0 transition duration-300 group-hover:opacity-100">

                    <ArrowUpRight
                        size={22}
                        className="text-cyan-400"
                    />

                </div>

            </div>

            {/* Content */}

            <div className="p-7">

                <h3 className="text-2xl font-bold transition group-hover:text-cyan-400">
                    {title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">
                    {description}
                </p>

                {/* Tech */}

                <div className="mt-6 flex flex-wrap gap-3">

                    {tech.map((item) => (
                        <span
                            key={item}
                            className="
                                rounded-full
                                border
                                border-cyan-500/20
                                bg-cyan-500/10
                                px-4
                                py-2
                                text-sm
                                font-medium
                                text-cyan-300
                            "
                        >
                            {item}
                        </span>
                    ))}

                </div>

                {/* Buttons */}

                <div className="mt-8 flex gap-4">

                    <a
                        href={github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            flex
                            items-center
                            gap-2
                            rounded-xl
                            bg-cyan-500
                            px-5
                            py-3
                            font-semibold
                            text-slate-950
                            transition
                            hover:scale-105
                            hover:bg-cyan-400
                        "
                    >
                        <FaGithub size={18} />

                        GitHub
                    </a>

                    <a
                        href={demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                            flex
                            items-center
                            gap-2
                            rounded-xl
                            border
                            border-slate-700
                            px-5
                            py-3
                            transition
                            hover:border-cyan-400
                            hover:bg-cyan-500/10
                        "
                    >
                        <ExternalLink size={18} />

                        Live Demo
                    </a>

                </div>

            </div>
        </motion.article>
    );
}