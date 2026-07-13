import Container from "@/components/UI/Container";
import FadeIn from "@/components/UI/FadeIn";
import GlassCard from "@/components/UI/GlassCard";
import SectionTitle from "@/components/UI/SectionTitle";
import { Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
    return (
        <FadeIn>
            <section
                id="contact"
                className="py-32"
            >
                <Container>

                    <SectionTitle
                        subtitle="Contact"
                        title="Let's Work Together"
                    />

                    <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-gray-400">
                        Whether you have an internship opportunity, freelance
                        project, collaboration idea or simply want to connect,
                        I'd be happy to hear from you.
                    </p>

                    <div className="mt-20 grid gap-12 lg:grid-cols-[1fr_1.2fr]">

                        {/* Left */}

                        <div>

                            <h2 className="text-4xl font-black">
                                Get In Touch
                            </h2>

                            <p className="mt-6 leading-8 text-gray-400">
                                I'm currently open to internships,
                                full-time opportunities and exciting
                                software development projects.
                                Feel free to reach out anytime.
                            </p>

                            <div className="mt-10 space-y-5">

                                <GlassCard>

                                    <div className="flex items-center gap-5">

                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">
                                            <Mail
                                                size={24}
                                                className="text-cyan-400"
                                            />
                                        </div>

                                        <div>

                                            <p className="text-sm text-gray-400">
                                                Email
                                            </p>

                                            <p className="font-semibold">
                                                sanapsachin2803@gmail.com
                                            </p>

                                        </div>

                                    </div>

                                </GlassCard>

                                <GlassCard>

                                    <div className="flex items-center gap-5">

                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">
                                            <Phone
                                                size={24}
                                                className="text-cyan-400"
                                            />
                                        </div>

                                        <div>

                                            <p className="text-sm text-gray-400">
                                                Phone
                                            </p>

                                            <p className="font-semibold">
                                                +91 96650 79840
                                            </p>

                                        </div>

                                    </div>

                                </GlassCard>

                                <GlassCard>

                                    <div className="flex items-center gap-5">

                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-500/10">
                                            <MapPin
                                                size={24}
                                                className="text-cyan-400"
                                            />
                                        </div>

                                        <div>

                                            <p className="text-sm text-gray-400">
                                                Location
                                            </p>

                                            <p className="font-semibold">
                                                Pune, Maharashtra, India
                                            </p>

                                        </div>

                                    </div>

                                </GlassCard>

                            </div>

                        </div>

                        {/* Right */}

                        <GlassCard>

                            <h3 className="text-3xl font-bold">
                                Connect With Me
                            </h3>

                            <p className="mt-4 leading-8 text-gray-400">
                                You can also connect with me through my
                                professional profiles.
                            </p>

                            <div className="mt-10 flex gap-6">

                                <a
                                    href="https://github.com/SachinSanap2803"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        flex
                                        h-16
                                        w-16
                                        items-center
                                        justify-center
                                        rounded-2xl
                                        border
                                        border-slate-700
                                        transition
                                        hover:border-cyan-400
                                        hover:bg-cyan-500/10
                                    "
                                >
                                    <FaGithub size={30} />
                                </a>

                                <a
                                    href="https://linkedin.com/in/SachinSanap2803"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="
                                        flex
                                        h-16
                                        w-16
                                        items-center
                                        justify-center
                                        rounded-2xl
                                        border
                                        border-slate-700
                                        transition
                                        hover:border-cyan-400
                                        hover:bg-cyan-500/10
                                    "
                                >
                                    <FaLinkedin size={30} />
                                </a>

                            </div>

                            <div className="mt-12 rounded-2xl border border-cyan-500/20 bg-cyan-500/10 p-6">

                                <h4 className="font-semibold text-cyan-300">
                                    Looking for Opportunities
                                </h4>

                                <p className="mt-3 leading-7 text-gray-300">
                                    Open to Software Engineering Internships,
                                    Full Stack Development roles and AI/ML
                                    opportunities.
                                </p>

                            </div>

                        </GlassCard>

                    </div>

                </Container>
            </section>
        </FadeIn>
    );
}