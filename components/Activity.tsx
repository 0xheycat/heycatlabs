import { ArrowUpRight, GitFork, Star, UsersRound } from 'lucide-react';
import type { GithubProfile, GithubRepository } from '@/lib/github';
import SectionHeader from './SectionHeader';

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value));
}

export default function Activity({
  profile,
  repositories,
  totalStars,
}: {
  profile: GithubProfile;
  repositories: GithubRepository[];
  totalStars: number;
}) {
  const totalForks = repositories.reduce((sum, repository) => sum + repository.forks_count, 0);

  return (
    <section className="section" id="activity">
      <SectionHeader
        index="03"
        eyebrow="Activity"
        title="Public signal from active repositories."
        description="Live GitHub data is revalidated hourly and falls back safely when the public API is unavailable."
      />

      <div className="activity-layout">
        <div className="metric-stack">
          <article><Star size={18} aria-hidden="true" /><strong>{totalStars.toLocaleString()}</strong><span>total stars</span></article>
          <article><GitFork size={18} aria-hidden="true" /><strong>{totalForks.toLocaleString()}</strong><span>recent forks</span></article>
          <article><UsersRound size={18} aria-hidden="true" /><strong>{profile.followers.toLocaleString()}</strong><span>followers</span></article>
        </div>

        <div className="activity-feed">
          <div className="feed-header"><span>repository</span><span>last public update</span></div>
          {repositories.length ? repositories.map((repository) => (
            <a key={repository.id} href={repository.html_url} target="_blank" rel="noreferrer">
              <div>
                <strong>{repository.name}</strong>
                <p>{repository.description ?? 'Open-source system and active experiment.'}</p>
              </div>
              <span>{formatDate(repository.updated_at)} <ArrowUpRight size={14} aria-hidden="true" /></span>
            </a>
          )) : <p className="feed-empty">GitHub activity is temporarily unavailable.</p>}
        </div>
      </div>
    </section>
  );
}
