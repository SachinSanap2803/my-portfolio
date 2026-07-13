"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { TypeAnimation } from "react-type-animation";

import Button from "../UI/Button";
import SocialLinks from "./SocialLinks";

export default function HeroContent() {
    return (
        <motion.div
            initial={{ opacity: 0, x: -80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
                duration: 0.8,
                ease: "easeOut",
            }}
            className="max-w-2xl"
        >
            {/* Availability */}

            <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2 backdrop-blur-md">

                <span className="h-3 w-3 animate-pulse rounded-full bg-emerald-400" />

                <span className="text-sm font-medium text-emerald-300">
                    Available for Internship & Full-Time Opportunities
                </span>

            </div>

            {/* Heading */}

            <p className="text-lg font-medium tracking-wide text-gray-300">
                Hi, I'm
            </p>

            <h1 className="mt-3 text-6xl font-black leading-none md:text-8xl">

                <span
                    className="
                    bg-[linear-gradient(90deg,#22d3ee,#3b82f6,#67e8f9,#22d3ee)]
                    bg-[length:200%_100%]
                    animate-[gradient_5s_linear_infinite]
                    bg-clip-text
                    text-transparent
                "
                >
                    Sachin Sanap
                </span>

            </h1>

            {/* Animated Role */}

            <div className="mt-8 min-h-[48px] text-3xl font-semibold text-gray-300">

                <TypeAnimation
                    sequence={[
                        "Full Stack Developer",
                        2000,
                        "Problem Solver",
                        2000,
                        "Open Source Contributor",
                        2000,
                    ]}
                    speed={45}
                    repeat={Infinity}
                    wrapper="span"
                />

            </div>

            {/* Description */}

            <p className="mt-8 max-w-xl text-lg leading-8 text-gray-400">
                Passionate Full Stack Developer with expertise in building
                modern, scalable web applications. Strong foundation in Data
                Structures & Algorithms, Object-Oriented Programming,
                Database Management Systems, Operating Systems and Computer
                Networks, with a keen interest in solving real-world
                problems through clean and efficient software solutions.
            </p>

            {/* Info */}

            <div className="mt-8 flex flex-wrap gap-4">

                <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/60 px-5 py-3 backdrop-blur-xl">

                    <MapPin
                        size={18}
                        className="text-cyan-400"
                    />

                    <span className="text-sm text-gray-300">
                        Pune, Maharashtra
                    </span>

                </div>

                <div className="rounded-full border border-slate-700 bg-slate-900/60 px-5 py-3 backdrop-blur-xl">

                    <span className="text-sm text-gray-300">
                        💻 Open to Opportunities
                    </span>

                </div>

            </div>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap gap-5">

                <Button href="#projects">
                    View Projects
                </Button>

                <Button
                    href="https://drive.google.com/file/d/1y96v0NmsqbWg5CAZxJ5dwwm24lNcVGiN/view?usp=sharing"
                    variant="secondary"
                >
                    Download Resume
                </Button>

            </div>

            {/* Social */}

            <div className="mt-10">
                <SocialLinks />
            </div>

        </motion.div>
    );
}