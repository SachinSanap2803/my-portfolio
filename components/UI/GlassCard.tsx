type GlassCardProps = {
    children: React.ReactNode;
};

export default function GlassCard({
    children,
}: GlassCardProps) {
    return (
        <div
            className="
                group
                relative
                overflow-hidden
                rounded-3xl
                border
                border-slate-800/80
                bg-slate-900/45
                p-8
                backdrop-blur-2xl
                transition-all
                duration-500
                hover:-translate-y-2
                hover:border-cyan-400/40
                hover:shadow-[0_20px_60px_rgba(34,211,238,0.12)]
            "
        >
            {/* Top Gradient Accent */}

            <div
                className="
                    absolute
                    left-0
                    top-0
                    h-1
                    w-full
                    bg-gradient-to-r
                    from-cyan-400
                    via-sky-400
                    to-cyan-300
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                "
            />

            {/* Glow Effect */}

            <div
                className="
                    pointer-events-none
                    absolute
                    inset-0
                    bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.08),transparent_45%)]
                    opacity-0
                    transition-opacity
                    duration-500
                    group-hover:opacity-100
                "
            />

            {/* Content */}

            <div className="relative z-10">
                {children}
            </div>
        </div>
    );
}