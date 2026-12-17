import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard.tsx";

export default function Projects() {
    return ( 
        <section id="projects" className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="text-3xl font-bold">Projects</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-3">
                {projects.map((p) => (
                    <ProjectCard key={p.title} project={p} />
                ))}
            </div>
        </section>
    );
}