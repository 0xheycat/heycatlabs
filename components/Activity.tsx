import { ArrowUpRight, Clock3, FolderGit2, RefreshCw } from 'lucide-react';
import type { GithubProfile, GithubRepository } from '@/lib/github';
import SectionHeader from './SectionHeader';
import styles from './Activity.module.css';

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
  const latest = githubAvailable ? repositories[0] : undefined;

  return (
    <section className="section" id="activity">
      <SectionHeader
        index="03"
        eyebrow="Activity"
        title="Recent public repository updates."
        description="GitHub data is refreshed hourly. When the API is unavailable, the page keeps the curated project list and hides live metrics rather than showing misleading zeroes."
      />

      <div className={styles.activityLayout}>
        <div className={styles.metricStack}>
          <article>
            <FolderGit2 size={18} aria-hidden="true" />
            <strong>{githubAvailable ? profile.public_repos.toLocaleString() : '—'}</strong>
            <span>public repositories</span>
          </article>
          <article>
            <Clock3 size={18} aria-hidden="true" />
            <strong>{latest ? formatDate(latest.updated_at) : '—'}</strong>
            <span>latest update</span>
          </article>
          <article>
            <RefreshCw size={18} aria-hidden="true" />
            <strong>{githubAvailable ? 'Live' : 'Paused'}</strong>
            <span>GitHub sync</span>
          </article>
        </div>

        <div className={styles.activityFeed}>
          <div className={styles.feedHeader}><span>repository</span><span>last public update</span></div>
          {githubAvailable && repositories.length ? repositories.map((repository) => (
            <a key={repository.id} href={repository.html_url} target="_blank" rel="noreferrer">
              <div>
                <strong>{repository.name}</strong>
                <p>{repository.description ?? 'Public repository and ongoing experiment.'}</p>
              </div>
              <span>{formatDate(repository.updated_at)} <ArrowUpRight size={14} aria-hidden="true" /></span>
            </a>
          )) : (
            <p className={styles.feedEmpty}>
              GitHub activity is temporarily unavailable. Project links above remain available.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
