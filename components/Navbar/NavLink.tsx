"use client";

type Props = {
    href: string;
    children: React.ReactNode;
    active?: boolean;
};

export default function NavLink({
    href,
    children,
    active = false,
}: Props) {
    return (
        <a
            href={href}
            className={`
                group
                relative
                px-1
                py-2
                text-[15px]
                font-medium
                tracking-wide
                transition-all
                duration-300
                ${
                    active
                        ? "text-cyan-400"
                        : "text-gray-300 hover:text-cyan-400"
                }
            `}
        >
            {children}

            {/* Underline */}

            <span
                className={`
                    absolute
                    bottom-0
                    left-0
                    h-[2px]
                    rounded-full
                    bg-cyan-400
                    transition-all
                    duration-300
                    ${
                        active
                            ? "w-full"
                            : "w-0 group-hover:w-full"
                    }
                `}
            />

            {/* Glow */}

            <span
                className={`
                    absolute
                    -bottom-[3px]
                    left-0
                    h-[6px]
                    rounded-full
                    bg-cyan-400/30
                    blur-md
                    transition-all
                    duration-300
                    ${
                        active
                            ? "w-full opacity-100"
                            : "w-0 opacity-0 group-hover:w-full group-hover:opacity-100"
                    }
                `}
            />
        </a>
    );
}