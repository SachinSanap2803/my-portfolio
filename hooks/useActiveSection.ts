"use client";

import { useEffect, useState } from "react";

const SECTION_IDS = [
    "home",
    "about",
    "skills",
    "projects",
    "experience",
    "education",
    "certifications",
    "achievements",
    "contact",
];

export default function useActiveSection() {
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            const navbarHeight = 110;
            const scrollY = window.scrollY;

            // If we're at the very top, always highlight Home.
            if (scrollY < 100) {
                setActiveSection("home");
                return;
            }

            let current = "home";

            for (const id of SECTION_IDS) {
                const section = document.getElementById(id);

                if (!section) continue;

                const top = section.offsetTop - navbarHeight;
                const bottom = top + section.offsetHeight;

                if (scrollY >= top && scrollY < bottom) {
                    current = id;
                    break;
                }
            }

            setActiveSection(current);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        window.addEventListener("resize", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("resize", handleScroll);
        };
    }, []);

    return activeSection;
}