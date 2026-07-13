import Container from "@/components/UI/Container";
import FadeIn from "@/components/UI/FadeIn";
import SectionTitle from "@/components/UI/SectionTitle";
import achievements from "@/data/achievements";
import AchievementCard from "./AchievementCard";

export default function Achievements() {
    return (
        <FadeIn>
            <section
                id="achievements"
                className="py-32"
            >
                <Container>
                    <SectionTitle
                        subtitle="Achievements"
                        title="Milestones & Accomplishments"
                    />

                    {/* Description */}

                    <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-gray-400">
                        Throughout my academic and professional journey, I have
                        actively participated in competitive programming,
                        internships, hackathons and technical communities,
                        constantly striving to improve my skills and contribute
                        to meaningful projects.
                    </p>

                    {/* Counter */}

                    <div className="mt-10 flex justify-center">
                        <div className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-6 py-3">
                            <span className="text-lg font-semibold text-cyan-300">
                                {achievements.length}+ Key Achievements
                            </span>
                        </div>
                    </div>

                    {/* Timeline */}

                    <div className="mx-auto mt-20 max-w-5xl space-y-10">
                        {achievements.map((achievement) => (
                            <AchievementCard
                                key={achievement.title}
                                title={achievement.title}
                                subtitle={achievement.subtitle}
                                year={achievement.year}
                                description={achievement.description}
                            />
                        ))}
                    </div>
                </Container>
            </section>
        </FadeIn>
    );
}