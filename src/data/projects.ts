export interface Project {
    title: string;
    description: string;
    tech: string[];
    liveUrl?: string;
    repoUrl?: string;
}

export const projects: Project[] = [
    {
        title: "ResolveIt",
        description: "Grievance management platform with role- based access.",
        tech: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    },
    {
        title: "ResumeMatch",
        description: "Resume and job description matching platform that returns a match score and provides analysis of the resume",
        tech: ["Python", "FastAPI", "PostgreSQL"],
    },
    {
        title: "Weather App",
        description: "A weather applicaation that provides live forecast search by city and allows to create a list of favorite cities.",
        tech: ["React", "OpenWeather API", "Shadcn/UI"],
    },
];