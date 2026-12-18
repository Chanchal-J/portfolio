import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
    return (
        <div className="rounded-xl border p-4 shadow-sm">
            <h3 className="text-xl font-semibold">{project.title}</h3>
            <p className="mt-2 text-gray-600">{project.description}</p>
            <div className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                    <span key={t} className="rounded bg-gray-100 px-2 py-1 text-sm">{t}</span>

                ))}
            </div>
            <div className="mt-4 flex gap-4 text-sm font-medium">
                {project.liveUrl && (
                    <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:underline"
                    >
                        Live Demo
                    </a>
                )}
                {project.repoUrl && (
                    <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gray-700 hover:underline"
                    >
                        GitHub
                    </a>
                )}
            </div>
        </div>
    );
}