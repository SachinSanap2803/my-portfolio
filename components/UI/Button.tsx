import Link from "next/link";

type ButtonProps = {
    href: string;
    children: React.ReactNode;
    variant?: "primary" | "secondary";
};

export default function Button({
    href,
    children,
    variant = "primary",
}: ButtonProps) {
    return (
        <Link
            href={href}
            className={`
                group
                relative
                inline-flex
                items-center
                justify-center
                overflow-hidden
                rounded-xl
                px-8
                py-4
                font-semibold
                transition-all
                duration-300
                hover:-translate-y-1
                hover:scale-[1.03]
                ${
                    variant === "primary"
                        ? `
                            bg-cyan-500
                            text-slate-950
                            shadow-[0_10px_30px_rgba(34,211,238,0.25)]
                            hover:bg-cyan-400
                            hover:shadow-[0_15px_40px_rgba(34,211,238,0.4)]
                        `
                        : `
                            border
                            border-slate-700
                            bg-slate-900/40
                            text-white
                            backdrop-blur-xl
                            hover:border-cyan-400
                            hover:bg-cyan-500/10
                        `
                }
            `}
        >
            {/* Shine Effect */}

            <span
                className="
                    absolute
                    inset-0
                    -translate-x-full
                    bg-gradient-to-r
                    from-transparent
                    via-white/20
                    to-transparent
                    transition-transform
                    duration-700
                    group-hover:translate-x-full
                "
            />

            <span className="relative z-10">
                {children}
            </span>
        </Link>
    );
}