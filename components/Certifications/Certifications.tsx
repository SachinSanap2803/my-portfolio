import Container from "@/components/UI/Container";
import FadeIn from "@/components/UI/FadeIn";
import SectionTitle from "@/components/UI/SectionTitle";
import certifications from "@/data/certifications";
import CertificationCard from "./CertificationCard";

export default function Certifications() {
    return (
        <FadeIn>
            <section
                id="certifications"
                className="py-32"
            >
                <Container>
                    <SectionTitle
                        subtitle="Certifications"
                        title="Licenses & Certifications"
                    />

                    {/* Description */}

                    <p className="mx-auto mt-6 max-w-3xl text-center text-lg leading-8 text-gray-400">
                        I continuously enhance my technical expertise through
                        industry-recognized certifications, online learning
                        and hands-on projects to stay updated with modern
                        technologies and best practices.
                    </p>

                    {/* Badge */}

                    <div className="mt-10 flex justify-center">
                        <div className="rounded-full border border-cyan-500/20 bg-cyan-500/10 px-6 py-3">
                            <span className="text-lg font-semibold text-cyan-300">
                                {certifications.length}+ Certifications
                            </span>
                        </div>
                    </div>

                    {/* Grid */}

                    <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
                        {certifications.map((certificate) => (
                            <CertificationCard
                                key={certificate.title}
                                title={certificate.title}
                                issuer={certificate.issuer}
                                date={certificate.date}
                                credential={certificate.credential}
                            />
                        ))}
                    </div>
                </Container>
            </section>
        </FadeIn>
    );
}