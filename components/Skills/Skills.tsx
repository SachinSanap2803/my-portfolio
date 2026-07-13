import FadeIn from "@/components/UI/FadeIn";
import GlassCard from "@/components/UI/GlassCard";
import SectionTitle from "@/components/UI/SectionTitle";
import skills from "@/data/skills";

export default function Skills() {
    return (
        <FadeIn>
            <section
                id="skills"
                className="mx-auto max-w-7xl px-8 py-32"
            >
                <SectionTitle
                    subtitle="Skills"
                    title="Technologies I Work With"
                />

                {/* Description */}

                <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-gray-400">
                    I enjoy working across the full stack, building scalable
                    applications with modern technologies. My expertise spans
                    frontend development, backend systems, databases, cloud
                    technologies and development tools.
                </p>

                {/* Stats */}

                <div className="mt-10 flex justify-center">
                    <div className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-6 py-3">
                        <span className="text-lg font-semibold text-cyan-300">
                            {skills.length}+ Technologies
                        </span>
                    </div>
                </div>

                {/* Skills Grid */}

                <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {skills.map((skill) => {
                        const Icon = skill.icon;

                        return (
                            <GlassCard key={skill.name}>
                                <div className="group flex flex-col items-center text-center">

                                    {/* Icon */}

                                    <div
                                        className="
                                            flex
                                            h-24
                                            w-24
                                            items-center
                                            justify-center
                                            rounded-2xl
                                            border
                                            border-cyan-500/20
                                            bg-cyan-500/5
                                            transition-all
                                            duration-300
                                            group-hover:scale-110
                                            group-hover:border-cyan-400
                                            group-hover:bg-cyan-500/10
                                            group-hover:shadow-[0_0_35px_rgba(34,211,238,0.18)]
                                        "
                                    >
                                        <Icon
                                            size={52}
                                            className="text-cyan-400"
                                        />
                                    </div>

                                    {/* Name */}

                                    <h3 className="mt-6 text-xl font-semibold transition group-hover:text-cyan-400">
                                        {skill.name}
                                    </h3>

                                    {/* Decorative Line */}

                                    <div className="mt-4 h-1 w-12 rounded-full bg-cyan-400 opacity-0 transition-all duration-300 group-hover:w-20 group-hover:opacity-100" />

                                </div>
                            </GlassCard>
                        );
                    })}
                </div>
            </section>
        </FadeIn>
    );
}