import { useEffect, useState } from "react";

interface GitHubRepo {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    language: string | null;
}

export default function GitHubRepos() {
    const [repos, setRepos] = useState<GitHubRepo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function loadRepos() {
            try {
                const res = await fetch(
                    "https://api.github.com/users/Chanchal-J/repos?sort=updated&per_page=3"
                );
                if (!res.ok) {
                    throw new Error(`GitHub returned ${res.status}`);
                }
                const data: GitHubRepo[] = await res.json();
                setRepos(data);
            } catch (err) {
                setError(err instanceof Error ? err.message : "Failed to load repos");
            } finally {
                setLoading(false);
            }
        }

        loadRepos();
    }, []);

    return (
        <section className="mx-auto max-w-5xl px-6 py-16">
            <h2 className="text-3xl font-bold">Recent GitHub Activity</h2>

            {loading && <p className="mt-4 text-gray-500">Loading repositories...</p>}
            {error && <p className="mt-4 text-red-600">{error}</p>}

            {!loading && !error && (
                <div className="mt-8 grid gap-6 md:grid-cols-3">
                    {repos.map((repo) => (
                        <a
                            key={repo.id}
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="rounded-xl border p-4 shadow-sm hover:border-blue-500"
                        >
                            <h3 className="text-lg font-semibold">{repo.name}</h3>
                            <p className="mt-2 text-sm text-gray-600">
                                {repo.description ?? "No description yet."}
                            </p>
                            {repo.language && (
                                <span className="mt-3 inline-block rounded bg-gray-100 px-2 py-1 text-xs">
                                    {repo.language}
                                </span>
                            )}
                        </a>
                    ))}
                </div>
            )}
        </section>
    );
}