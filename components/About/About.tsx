import Container from "@/components/UI/Container";
import FadeIn from "@/components/UI/FadeIn";
import GlassCard from "@/components/UI/GlassCard";
import SectionTitle from "@/components/UI/SectionTitle";
import {
    Brain,
    Briefcase,
    Code2,
    GraduationCap,
    Laptop,
    MapPin,
    Trophy,
    User,
} from "lucide-react";

export default function About() {
    return (
        <FadeIn>
            <section
                id="about"
                className="py-32"
            >
                <Container>

                    <SectionTitle
                        subtitle="About Me"
                        title="Know Me Better"
                    />

                    <div className="mt-20 grid gap-16 lg:grid-cols-2">

                        {/* Left */}

                        <div>

                            <div className="inline-flex rounded-full border border-cyan-500/20 bg-cyan-500/10 px-4 py-2 text-sm text-cyan-300">
                                Full Stack Developer • AI Enthusiast
                            </div>

                            <h2 className="mt-6 text-5xl font-black leading-tight">
                                Passionate about building
                                <span className="text-cyan-400">
                                    {" "}modern software
                                </span>
                            </h2>

                            <p className="mt-8 text-lg leading-8 text-gray-400">
                                I'm <span className="font-semibold text-white">Sachin Sanap</span>,
                                a B.Tech Information Technology student at
                                <span className="text-cyan-400"> PCCOE, Pune</span>.
                                I specialize in MERN Stack Development and enjoy creating
                                scalable, secure and user-friendly web applications while
                                strengthening my problem-solving skills through competitive
                                programming and AI-based projects.
                            </p>

                            <p className="mt-6 text-lg leading-8 text-gray-400">
                                Alongside development, I've solved
                                <span className="font-semibold text-cyan-400"> 850+ DSA problems</span>,
                                participated in internships, hackathons and continuously
                                explore new technologies to become a better software engineer.
                            </p>

                            {/* Quick Facts */}

                            <div className="mt-10 grid grid-cols-2 gap-5">

                                <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
                                    <MapPin className="mb-3 text-cyan-400" />
                                    <h4 className="font-semibold">
                                        Location
                                    </h4>
                                    <p className="mt-2 text-sm text-gray-400">
                                        Pune, Maharashtra
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
                                    <Laptop className="mb-3 text-cyan-400" />
                                    <h4 className="font-semibold">
                                        Experience
                                    </h4>
                                    <p className="mt-2 text-sm text-gray-400">
                                        MERN Stack Development
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
                                    <Trophy className="mb-3 text-cyan-400" />
                                    <h4 className="font-semibold">
                                        DSA
                                    </h4>
                                    <p className="mt-2 text-sm text-gray-400">
                                        850+ Problems Solved
                                    </p>
                                </div>

                                <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
                                    <Brain className="mb-3 text-cyan-400" />
                                    <h4 className="font-semibold">
                                        Interests
                                    </h4>
                                    <p className="mt-2 text-sm text-gray-400">
                                        AI • Web • Open Source
                                    </p>
                                </div>

                            </div>

                        </div>

                        {/* Right */}

                        <div className="grid gap-6 sm:grid-cols-2">

                            <GlassCard>

                                <User
                                    className="text-cyan-400"
                                    size={36}
                                />

                                <h3 className="mt-5 text-xl font-bold">
                                    About Me
                                </h3>

                                <p className="mt-4 text-gray-400 leading-7">
                                    Passionate MERN Stack Developer focused on
                                    building scalable software and continuously
                                    learning modern technologies.
                                </p>

                            </GlassCard>

                            <GlassCard>

                                <Code2
                                    className="text-cyan-400"
                                    size={36}
                                />

                                <h3 className="mt-5 text-xl font-bold">
                                    Technical Skills
                                </h3>

                                <p className="mt-4 text-gray-400 leading-7">
                                    Java, Python, React, Node.js, Express,
                                    MongoDB, Spring Boot, TensorFlow,
                                    Docker, Git & REST APIs.
                                </p>

                            </GlassCard>

                            <GlassCard>

                                <GraduationCap
                                    className="text-cyan-400"
                                    size={36}
                                />

                                <h3 className="mt-5 text-xl font-bold">
                                    Education
                                </h3>

                                <p className="mt-4 text-gray-400 leading-7">
                                    B.Tech Information Technology
                                    <br />
                                    PCCOE, Pune
                                    <br />
                                    CGPA: <span className="text-cyan-400">8.15</span>
                                </p>

                            </GlassCard>

                            <GlassCard>

                                <Briefcase
                                    className="text-cyan-400"
                                    size={36}
                                />

                                <h3 className="mt-5 text-xl font-bold">
                                    Experience
                                </h3>

                                <p className="mt-4 text-gray-400 leading-7">
                                    Web Developer Intern at Zidio Development
                                    and Social Media Marketing Intern at
                                    CodeServeTech Solution.
                                </p>

                            </GlassCard>

                        </div>

                    </div>

                </Container>
            </section>
        </FadeIn>
    );
}