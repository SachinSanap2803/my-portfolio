import Container from "@/components/UI/Container";
import { ArrowUp } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="relative mt-20 border-t border-slate-800/80">

            {/* Top Glow */}

            <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent" />

            <Container>

                <div className="flex flex-col items-center justify-between gap-10 py-12 lg:flex-row">

                    {/* Left */}

                    <div className="text-center lg:text-left">

                        <h2 className="text-3xl font-black">

                            <span className="text-cyan-400">&lt;</span>

                            Sachin
                            <span className="text-cyan-400">.dev</span>

                            <span className="text-cyan-400">/&gt;</span>

                        </h2>

                        <p className="mt-4 max-w-md leading-7 text-gray-400">
                            Passionate Full Stack Developer focused on building
                            scalable, user-friendly and modern web applications.
                        </p>

                        <p className="mt-6 text-sm text-gray-500">
                            © {new Date().getFullYear()} Sachin Sanap. All Rights Reserved.
                        </p>

                    </div>

                    {/* Center */}

                    <div className="flex items-center gap-5">

                        <a
                            href="https://github.com/SachinSanap2803"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                            className="
                                flex
                                h-14
                                w-14
                                items-center
                                justify-center
                                rounded-2xl
                                border
                                border-slate-700
                                bg-slate-900/40
                                transition-all
                                duration-300
                                hover:-translate-y-1
                                hover:border-cyan-400
                                hover:bg-cyan-500/10
                            "
                        >
                            <FaGithub size={26} />
                        </a>

                        <a
                            href="https://linkedin.com/in/SachinSanap2803"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                            className="
                                flex
                                h-14
                                w-14
                                items-center
                                justify-center
                                rounded-2xl
                                border
                                border-slate-700
                                bg-slate-900/40
                                transition-all
                                duration-300
                                hover:-translate-y-1
                                hover:border-cyan-400
                                hover:bg-cyan-500/10
                            "
                        >
                            <FaLinkedin size={26} />
                        </a>

                    </div>

                    {/* Right */}

                    <div className="flex flex-col items-center gap-5">

                        <a
                            href="#home"
                            aria-label="Back to top"
                            className="
                                flex
                                h-14
                                w-14
                                items-center
                                justify-center
                                rounded-full
                                border
                                border-slate-700
                                bg-slate-900/40
                                transition-all
                                duration-300
                                hover:-translate-y-1
                                hover:border-cyan-400
                                hover:bg-cyan-500/10
                            "
                        >
                            <ArrowUp size={22} />
                        </a>

                        <p className="text-center text-sm text-gray-500">
                            Built with ❤️ by Sachin Sanap
                        </p>

                    </div>

                </div>

            </Container>
        </footer>
    );
}