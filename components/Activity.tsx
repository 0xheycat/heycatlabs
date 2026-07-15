import { ArrowUpRight, Database, FolderGit2, RefreshCw } from 'lucide-react';
import type { GithubProfile, GithubRepository } from '@/lib/github';
import SectionHeader from './SectionHeader';

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

export default function Activity({
  profile,
  repositories,
  githubAvailable,
}: {
  profile: GithubProfile;
  repositories: GithubRepository[];
  githubAvailable: boolean;
}) {
  const latest = repositories[0];

  return (
    <section className="section" id="activity">
      <SectionHeader
        index="03"
        eyebrow="Activity"
        title="Recent public repository updates."
        description="Repository information is refreshed hourly. When GitHub is unavailable, the page labels its fallback data instead of presenting zero values as live metrics."
      />

      <div className="activity-layout">
        <div className="metric-stack activity-context">
          <article>
            <FolderGit2 size={18} aria-hidden="true" />
            <strong>{githubAvailable ? profile.public_repos.toLocaleString() : '—'}</strong>
            <span>public repositories</span>
          </article>
          <article>
            <RefreshCw size={18} aria-hidden="true" />
            <strong>{latest?.name ?? 'Unavailable'}</strong>
            <span>recently updated</span>
          </article>
          <article>
            <Database size={18} aria-hidden="true" />
            <strong>{githubAvailable ? 'GitHub API' : 'Fallback'}</strong>
            <span>data source</span>
          </article>
        </div>

        <div className="activity-feed">
          <div className="feed-header"><span>repository</span><span>last public update</span></div>
          {!githubAvailable ? (
            <p className="feed-notice">GitHub could not be reached. The repository list below is curated fallback data.</p>
          ) : null}
          {repositories.length ? repositories.map((repository) => (
            <a key={repository.id} href={repository.html_url} target="_blank" rel="noreferrer">
              <div>
                <strong>{repository.name}</strong>
                <p>{repository.description ?? 'Public repository by 0xheycat.'}</p>
              </div>
              <span>
                {githubAvailable ? formatDate(repository.updated_at) : 'Repository'}
                <ArrowUpRight size={14} aria-hidden="true" />
              </span>
            </a>
          )) : <p className="feed-empty">Repository activity is temporarily unavailable.</p>}
        </div>
      </div>
    </section>
  );
}
