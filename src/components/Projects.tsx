import { Star, GitFork, ExternalLink, ArrowUpRight } from 'lucide-react';
import { repos, profile, type Repo } from '@/data/portfolio';

const languageColors: Record<string, string> = {
  Python: '#3572A5',
  JavaScript: '#f1e05a',
  HTML: '#e34c26',
  TypeScript: '#3178c6',
};

function ProjectCard({ repo, featured }: { repo: Repo; featured: boolean }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noreferrer"
      className={`card group relative flex flex-col p-6 hover:border-accent-500/50 hover:bg-ink-900 ${
        featured ? 'sm:col-span-2' : ''
      }`}
    >
      {featured && (
        <span className="absolute right-5 top-5 rounded-full bg-accent-500/10 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-accent-400">
          Featured
        </span>
      )}
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-mono text-base font-semibold text-ink-50 transition-colors group-hover:text-accent-400">
          {repo.name}
        </h3>
        <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-500 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-400" />
      </div>

      <p className={`mt-2.5 text-sm leading-relaxed text-ink-400 ${featured ? 'max-w-xl' : ''}`}>
        {repo.description}
      </p>

      {featured && (
        <div className="mt-4 flex flex-wrap gap-1.5">
          {repo.topics.map((t) => (
            <span
              key={t}
              className="rounded-full border border-ink-700 px-2.5 py-0.5 font-mono text-[10px] text-ink-300"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="mt-auto flex items-center gap-4 pt-5 text-xs text-ink-400">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: languageColors[repo.language] ?? '#666a7a' }}
            />
            {repo.language}
          </span>
        )}
        {repo.stars > 0 && (
          <span className="flex items-center gap-1">
            <Star className="h-3.5 w-3.5" />
            {repo.stars}
          </span>
        )}
        {repo.forks > 0 && (
          <span className="flex items-center gap-1">
            <GitFork className="h-3.5 w-3.5" />
            {repo.forks}
          </span>
        )}
        {repo.homepage && (
          <span className="ml-auto flex items-center gap-1 text-accent-400/90">
            <ExternalLink className="h-3.5 w-3.5" />
            Live
          </span>
        )}
      </div>
    </a>
  );
}

export default function Projects() {
  const [first, second, ...rest] = repos;
  const grid = rest.filter((r) => r.name !== 'ImKrishana');

  return (
    <section id="projects" className="py-24">
      <div className="section-pad">
        <p className="font-mono text-sm text-accent-400">02 / projects</p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-3xl font-bold tracking-tight text-ink-50 sm:text-4xl">
            Things I've built
          </h2>
          <a
            href={`${profile.profileUrl}?tab=repositories`}
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center gap-1.5 text-sm text-accent-400 transition-colors hover:text-accent-300"
          >
            All repositories
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <ProjectCard repo={first} featured />
          <ProjectCard repo={second} featured />
          {grid.map((repo) => (
            <ProjectCard key={repo.name} repo={repo} featured={false} />
          ))}
        </div>
      </div>
    </section>
  );
}
