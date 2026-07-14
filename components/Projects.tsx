import { ArrowUpRight, Code2, GitFork, Star } from 'lucide-react';
import type { GithubRepository } from '@/lib/github';
import SectionHeader from './SectionHeader';

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', year: 'numeric' }).format(new Date(value));
}

export default function Projects({ repositories }: { repositories: GithubRepository[] }) {
  return (
    <section className="section" id="work">
      <div className="section-panel">
        <SectionHeader
          eyebrow="Work"
          title="Recent repositories and active experiments"
          description="Live GitHub data is used when available, with graceful fallback when the API is rate-limited."
        />

        {!repositories.length ? (
          <div className="empty-state">
            <Code2 size={22} aria-hidden="true" />
            <p>Repository data is temporarily unavailable. The work is still available directly on GitHub.</p>
            <a href="https://github.com/0xheycat?tab=repositories" target="_blank" rel="noreferrer">Browse repositories <ArrowUpRight size={15} /></a>
          </div>
        ) : (
          <div className="project-grid">
            {repositories.map((repository, index) => (
              <article className="project-card" key={repository.id}>
                <div className="project-card-top">
                  <span className="project-index">0{index + 1}</span>
                  <a href={repository.html_url} target="_blank" rel="noreferrer" aria-label={`Open ${repository.name} on GitHub`}>
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </a>
                </div>
                <div>
                  <h3>{repository.name}</h3>
                  <p>{repository.description || 'Open-source work and active experiments from 0xheycat.'}</p>
                </div>
                <footer className="project-meta">
                  <div>
                    {repository.language && <span className="language"><i />{repository.language}</span>}
                    <span><Star size={14} aria-hidden="true" />{repository.stargazers_count}</span>
                    <span><GitFork size={14} aria-hidden="true" />{repository.forks_count}</span>
                  </div>
                  <time dateTime={repository.updated_at}>{formatDate(repository.updated_at)}</time>
                </footer>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
