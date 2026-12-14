import { ArrowUpRight, Code2, Layers, Star } from 'lucide-react';
import { CountUpNumber } from '@/components/microkit';
import type { GithubRepository } from '@/lib/github';
import { formatDate } from '@/lib/format';
import SectionHeader from './SectionHeader';
import styles from './Activity.module.css';

export default function Activity({
  repositories,
  totalStars,
  languageCount,
  liveToolsCount,
  githubAvailable,
}: {
  repositories: GithubRepository[];
  totalStars: number;
  languageCount: number;
  liveToolsCount: number;
  githubAvailable: boolean;
}) {
  return (
    <section className="section" id="activity">
      <SectionHeader
        index="03"
        eyebrow="Activity"
        title="Recent public repository updates."
        description="Aggregate open-source signals refreshed hourly from GitHub. When the API is unavailable, curated work remains accessible without misleading zeroes."
      />

      <div className={styles.activityLayout}>
        <div className={styles.metricStack}>
          <article>
            <Star size={18} aria-hidden="true" />
            <strong>{githubAvailable ? <CountUpNumber value={totalStars} /> : '—'}</strong>
            <span>total GitHub stars</span>
          </article>
          <article>
            <Code2 size={18} aria-hidden="true" />
            <strong>
              {githubAvailable && languageCount > 0 ? <CountUpNumber value={languageCount} /> : '—'}
            </strong>
            <span>active languages</span>
          </article>
          <article>
            <Layers size={18} aria-hidden="true" />
            <strong>
              <CountUpNumber value={liveToolsCount} duration={1200} />
            </strong>
            <span>live tools &amp; demos</span>
          </article>
        </div>

        <div className={styles.activityFeed}>
          <div className={styles.feedHeader}>
            <span>repository</span>
            <span>last public update</span>
          </div>
          {githubAvailable && repositories.length ? (
            repositories.map((repository) => (
              <a key={repository.id} href={repository.html_url} target="_blank" rel="noreferrer">
                <div>
                  <strong>{repository.name}</strong>
                  <p>{repository.description ?? 'Public repository and ongoing experiment.'}</p>
                </div>
                <span>
                  {formatDate(repository.updated_at)} <ArrowUpRight size={14} aria-hidden="true" />
                </span>
              </a>
            ))
          ) : (
            <p className={styles.feedEmpty}>
              GitHub activity is temporarily unavailable. Project links above remain available.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
