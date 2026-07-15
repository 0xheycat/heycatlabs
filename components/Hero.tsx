import { AlertCircle, ArrowDown, ArrowUpRight, CheckCircle2, Terminal } from 'lucide-react';
import { site } from '@/data/site';
import type { GithubProfile, GithubRepository } from '@/lib/github';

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
    <section className="hero" id="top">
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />

      <div className="hero-main">
        <div className="issue-line">
          <span className="signal-dot" />
          <span>0xheycat / projects and public work</span>
          <span>·</span>
          <span>{githubAvailable ? 'GitHub data available' : 'GitHub data temporarily unavailable'}</span>
        </div>

        <p className="hero-kicker">Independent developer · MCP · automation · web3</p>
        <h1>{site.title}</h1>
        <p className="hero-description">{site.description}</p>

        <div className="hero-actions">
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

        <div className="hero-metrics" aria-label="Current public work information">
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

      <aside className="runtime-card" aria-label="Current work">
        <div className="window-bar">
          <span className="window-dots"><i /><i /><i /></span>
          <span>current-work</span>
          <Terminal size={15} aria-hidden="true" />
        </div>

        <div className="runtime-profile">
          <img src={profile.avatar_url} alt="0xheycat GitHub avatar" width="64" height="64" />
          <div>
            <span className="runtime-label">profile</span>
            <strong>@{profile.login}</strong>
            <small>{profile.bio ?? 'MCP projects, repository tooling, and web3 experiments.'}</small>
          </div>
        </div>

        <div className="runtime-lines">
          {site.currentFocus.map((focus, index) => (
            <div key={focus}>
              <span>focus {index + 1}</span>
              <strong>{focus}</strong>
            </div>
          ))}
        </div>

        <div className={`runtime-status ${githubAvailable ? '' : 'status-offline'}`}>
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
