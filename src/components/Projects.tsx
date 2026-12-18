import { useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard.tsx";

const filters = ["All", "React", "TypeScript", "Python", "PostgreSQL"];

export default function Projects() {
    const [selectedTech, setSelectedTech] = useState<string>("All");

    const filteredProjects =
        selectedTech === "All"
            ? projects
            : projects.filter((p) => p.tech.includes(selectedTech));

    return (
        <section id="projects" className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="text-3xl font-bold">Projects</h2>

            <div className="mt-4 flex flex-wrap gap-2">
                {filters.map((tech) => (
                    <button
                        key={tech}
                        onClick={() => setSelectedTech(tech)}
                        className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${selectedTech === tech
                                ? "bg-blue-600 text-white"
                                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                            }`}
                    >
                        {tech}
                    </button>
                ))}
            </div>

            <div className="mt-8 grid gap-6 md:grid-cols-3">
                {filteredProjects.map((p) => (
                    <ProjectCard key={p.title} project={p} />
                ))}
            </div>
        </section>
    );
}