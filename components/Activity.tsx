import { ArrowUpRight } from 'lucide-react';
import type { GithubRepository } from '@/lib/github';
import SectionHeader from './SectionHeader';

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(new Date(value));
}

export default function Activity({ repositories }: { repositories: GithubRepository[] }) {
  return (
    <section className="section" aria-labelledby="activity">
      <div className="section-panel">
        <SectionHeader
          eyebrow="Activity"
          title="Recent public movement"
          description="Latest visible repository updates from the public profile."
          id="activity"
        />
        <div className="activity-list">
          {repositories.length ? repositories.map((repository) => (
            <a className="activity-row" key={repository.id} href={repository.html_url} target="_blank" rel="noreferrer">
              <span>
                <strong>{repository.name}</strong>
                <p>{repository.description || 'Repository update'}</p>
              </span>
              <span>{formatDate(repository.updated_at)} <ArrowUpRight size={14} aria-hidden="true" /></span>
            </a>
          )) : (
            <div className="activity-row"><p>Activity data is temporarily unavailable.</p></div>
          )}
        </div>
      </div>
    </section>
  );
}
