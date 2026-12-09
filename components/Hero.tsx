import { AlertCircle, ArrowDown, ArrowUpRight, CheckCircle2, Terminal } from 'lucide-react';
import { site } from '@/data/site';
import type { GithubProfile, GithubRepository } from '@/lib/github';
import styles from './Hero.module.css';

type HeroProps = {
  profile: GithubProfile;
  repositories: GithubRepository[];
  githubAvailable: boolean;
};

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

export default function Hero({ profile, repositories, githubAvailable }: HeroProps) {
  const latest = githubAvailable ? repositories[0] : undefined;
  const StatusIcon = githubAvailable ? CheckCircle2 : AlertCircle;

  return (
    <section className={styles.hero} id="top">
      <div className={`${styles.heroOrbit} ${styles.heroOrbitOne}`} aria-hidden="true" />
      <div className={`${styles.heroOrbit} ${styles.heroOrbitTwo}`} aria-hidden="true" />

      <div className={styles.heroMain}>
        <div className={styles.issueLine}>
          <span className={styles.signalDot} />
          <span>0xheycat / projects and public work</span>
          <span>·</span>
          <span>{githubAvailable ? 'GitHub data available' : 'GitHub data temporarily unavailable'}</span>
        </div>

        <p className={styles.heroKicker}>Independent developer · MCP · automation · web3</p>
        <h1>{site.title}</h1>
        <p className={styles.heroDescription}>{site.description}</p>

        <div className={styles.heroActions}>
          <a className="button button-primary" href="#systems">
            View work <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a
            className="button button-secondary"
            href={profile.html_url}
            target="_blank"
            rel="me noreferrer"
          >
            GitHub profile <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.heroMetrics} aria-label="Current public work information">
          <div>
            <strong>{githubAvailable ? profile.public_repos.toLocaleString() : '—'}</strong>
            <span>public repositories</span>
          </div>
          <div>
            <strong>{latest ? formatDate(latest.updated_at) : '—'}</strong>
            <span>latest repository update</span>
          </div>
          <div>
            <strong>{githubAvailable ? 'Live' : 'Paused'}</strong>
            <span>GitHub data status</span>
          </div>
        </div>
      </div>

      <aside className={styles.runtimeCard} aria-label="Current work">
        <div className={styles.windowBar}>
          <span className={styles.windowDots}><i /><i /><i /></span>
          <span>current-work</span>
          <Terminal size={15} aria-hidden="true" />
        </div>

        <div className={styles.runtimeProfile}>
          <img src={profile.avatar_url} alt="0xheycat GitHub avatar" width={64} height={64} fetchPriority="high" decoding="async" />
          <div>
            <span className={styles.runtimeLabel}>profile</span>
            <strong>@{profile.login}</strong>
            <small>{profile.bio ?? 'MCP projects, repository tooling, and web3 experiments.'}</small>
          </div>
        </div>

        <div className={styles.runtimeLines}>
          {site.currentFocus.map((focus, index) => (
            <div key={focus}>
              <span>focus {index + 1}</span>
              <strong>{focus}</strong>
            </div>
          ))}
        </div>

        <div className={`${styles.runtimeStatus} ${githubAvailable ? '' : styles.statusOffline}`}>
          <StatusIcon size={16} aria-hidden="true" />
          <span>
            {githubAvailable
              ? 'Repository information loaded from GitHub'
              : 'Showing curated project information until GitHub responds'}
          </span>
        </div>
      </aside>
    </section>
  );
}
