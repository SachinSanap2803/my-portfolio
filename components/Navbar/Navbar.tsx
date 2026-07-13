"use client";

import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import navigation from "@/data/navigation";
import useActiveSection from "@/hooks/useActiveSection";
import NavLink from "./NavLink";

export default function Navbar() {
    const activeSection = useActiveSection();

    const [scrolled, setScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 30);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "auto";

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [menuOpen]);

    return (
        <header className="fixed inset-x-0 top-0 z-50">
            <div className="mx-auto max-w-7xl px-5 pt-5">

                <nav
                    className={`transition-all duration-500 ${
                        scrolled
                            ? "rounded-2xl border border-cyan-500/20 bg-slate-950/80 py-4 shadow-[0_10px_50px_rgba(0,0,0,0.45)] backdrop-blur-2xl"
                            : "rounded-2xl border border-white/10 bg-slate-950/55 py-5 backdrop-blur-xl"
                    }`}
                >
                    <div className="flex items-center justify-between px-6 lg:px-8">

                        {/* Logo */}

                        <a
                            href="#home"
                            className="group flex items-center gap-2"
                        >
                            <span className="text-3xl font-black text-cyan-400 transition group-hover:rotate-6">
                                &lt;
                            </span>

                            <span className="text-2xl font-bold tracking-wide">
                                Sachin
                                <span className="text-cyan-400">
                                    .dev
                                </span>
                            </span>

                            <span className="text-3xl font-black text-cyan-400 transition group-hover:-rotate-6">
                                /&gt;
                            </span>
                        </a>

                        {/* Desktop */}

                        <div className="ml-12 hidden items-center gap-7 lg:flex">
                            {navigation.map((item) => (
                                <NavLink
                                    key={item.name}
                                    href={item.href}
                                    active={
                                        activeSection ===
                                        item.href.replace("#", "")
                                    }
                                >
                                    {item.name}
                                </NavLink>
                            ))}
                        </div>

                        {/* Mobile Button */}

                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="rounded-xl border border-slate-700 p-2 transition hover:border-cyan-400 lg:hidden"
                            aria-label="Toggle navigation menu"
                        >
                            {menuOpen ? (
                                <X size={24} />
                            ) : (
                                <Menu size={24} />
                            )}
                        </button>

                    </div>

                    {/* Mobile Menu */}

                    <div
                        className={`overflow-hidden transition-all duration-300 lg:hidden ${
                            menuOpen
                                ? "max-h-[500px] opacity-100"
                                : "max-h-0 opacity-0"
                        }`}
                    >
                        <div className="mt-6 border-t border-slate-800 px-6 py-6">

                            <div className="flex flex-col gap-5">

                                {navigation.map((item) => (
                                    <a
                                        key={item.name}
                                        href={item.href}
                                        onClick={() => setMenuOpen(false)}
                                        className={`rounded-xl px-4 py-3 transition ${
                                            activeSection ===
                                            item.href.replace("#", "")
                                                ? "bg-cyan-500/10 text-cyan-400"
                                                : "text-gray-300 hover:bg-slate-800 hover:text-cyan-400"
                                        }`}
                                    >
                                        {item.name}
                                    </a>
                                ))}

                            </div>

                        </div>
                    </div>

                </nav>

            </div>
        </header>
    );
}