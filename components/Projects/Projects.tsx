import Container from "@/components/UI/Container";
import FadeIn from "@/components/UI/FadeIn";
import SectionTitle from "@/components/UI/SectionTitle";
import projects from "@/data/projects";
import ProjectCard from "./ProjectCard";

export default function Projects() {
    return (
        <FadeIn>
            <section
                id="projects"
                className="py-32"
            >
                <Container>
                    <SectionTitle
                        subtitle="Projects"
                        title="Featured Projects"
                    />

                    <div className="mt-16 grid gap-10 lg:grid-cols-2">
                        {projects.map((project) => (
                            <ProjectCard
                                key={project.id}
                                title={project.title}
                                description={project.description}
                                image={project.image}
                                github={project.github}
                                demo={project.demo}
                                tech={project.tech}
                            />
                        ))}
                    </div>
                </Container>
            </section>
        </FadeIn>
    );
}