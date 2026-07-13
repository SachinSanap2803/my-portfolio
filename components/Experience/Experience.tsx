import FadeIn from "@/components/UI/FadeIn";
import SectionTitle from "@/components/UI/SectionTitle";
import experience from "@/data/experience";
import { Briefcase } from "lucide-react";

export default function Experience() {
    return (
        <FadeIn>
            <section
                id="experience"
                className="mx-auto max-w-7xl px-8 py-32"
            >
                <SectionTitle
                    subtitle="Experience"
                    title="Professional Journey"
                />

                <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-gray-400">
                    My professional experience through internships and real-world
                    projects has helped me strengthen my technical skills,
                    collaboration and problem-solving abilities.
                </p>

                <div className="relative mx-auto mt-20 max-w-5xl">

                    {/* Timeline */}

                    <div className="absolute left-5 top-0 h-full w-[2px] bg-gradient-to-b from-cyan-400 via-cyan-500/40 to-transparent" />

                    {experience.map((item, index) => (
                        <div
                            key={item.role}
                            className={`${index !== 0 ? "mt-14" : ""} relative pl-20`}
                        >
                            {/* Timeline Node */}

                            <div className="absolute left-0 top-3 flex h-10 w-10 items-center justify-center rounded-full border border-cyan-400 bg-slate-900 shadow-[0_0_25px_rgba(34,211,238,0.25)]">

                                <Briefcase
                                    size={18}
                                    className="text-cyan-400"
                                />

                            </div>

                            {/* Card */}

                            <div
                                className="
                                    rounded-3xl
                                    border
                                    border-slate-800
                                    bg-slate-900/40
                                    p-8
                                    backdrop-blur-xl
                                    transition-all
                                    duration-300
                                    hover:border-cyan-400/40
                                    hover:shadow-[0_20px_60px_rgba(34,211,238,0.12)]
                                "
                            >
                                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">

                                    <div>

                                        <h3 className="text-2xl font-bold">
                                            {item.role}
                                        </h3>

                                        <p className="mt-2 font-medium text-cyan-400">
                                            {item.company}
                                        </p>

                                    </div>

                                    <span className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm font-semibold text-cyan-300">
                                        {item.duration}
                                    </span>

                                </div>

                                <p className="mt-6 leading-8 text-gray-400">
                                    {item.description}
                                </p>
                            </div>

                        </div>
                    ))}

                </div>
            </section>
        </FadeIn>
    );
}