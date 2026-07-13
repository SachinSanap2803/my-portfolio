type SectionTitleProps = {
    subtitle: string;
    title: string;
};

export default function SectionTitle({
    subtitle,
    title,
}: SectionTitleProps) {
    return (
        <div className="mb-20 text-center">

            {/* Subtitle */}

            <div className="inline-flex items-center gap-3 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2">

                <div className="h-2 w-2 rounded-full bg-cyan-400" />

                <p className="text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">
                    {subtitle}
                </p>

            </div>

            {/* Title */}

            <h2 className="mt-8 text-4xl font-black leading-tight md:text-6xl">
                {title}
            </h2>

            {/* Decorative Line */}

            <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-cyan-400 via-sky-400 to-cyan-300" />

        </div>
    );
}