import FadeIn from "@/components/UI/FadeIn";
import GlassCard from "@/components/UI/GlassCard";
import SectionTitle from "@/components/UI/SectionTitle";
import education from "@/data/education";
import { Award, CalendarDays, GraduationCap } from "lucide-react";

export default function Education() {
    return (
        <FadeIn>
            <section
                id="education"
                className="mx-auto max-w-7xl px-8 py-32"
            >
                <SectionTitle
                    subtitle="Education"
                    title="Academic Journey"
                />

                <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-gray-400">
                    My academic journey has provided a strong foundation in
                    computer science while allowing me to explore software
                    development, competitive programming and modern technologies.
                </p>

                <div className="mt-20 space-y-8">
                    {education.map((item) => (
                        <GlassCard key={item.degree}>
                            <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">

                                {/* Left */}

                                <div className="flex gap-6">

                                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-cyan-500/20 bg-cyan-500/10">
                                        <GraduationCap
                                            size={30}
                                            className="text-cyan-400"
                                        />
                                    </div>

                                    <div>

                                        <h3 className="text-3xl font-bold">
                                            {item.degree}
                                        </h3>

                                        <p className="mt-3 text-lg font-medium text-cyan-400">
                                            {item.college}
                                        </p>

                                    </div>

                                </div>

                                {/* Right */}

                                <div className="flex flex-wrap gap-4">

                                    <div className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-900/50 px-5 py-3">

                                        <CalendarDays
                                            size={18}
                                            className="text-cyan-400"
                                        />

                                        <span className="text-sm font-medium text-gray-300">
                                            {item.duration}
                                        </span>

                                    </div>

                                    <div className="flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-3">

                                        <Award
                                            size={18}
                                            className="text-cyan-400"
                                        />

                                        <span className="text-sm font-semibold text-cyan-300">
                                            {item.grade}
                                        </span>

                                    </div>

                                </div>

                            </div>
                        </GlassCard>
                    ))}
                </div>
            </section>
        </FadeIn>
    );
}