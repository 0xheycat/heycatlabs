import { ArrowDown, ArrowUpRight, CheckCircle2, Terminal } from 'lucide-react';
import { site } from '@/data/site';
import type { GithubProfile, GithubRepository } from '@/lib/github';

type HeroProps = {
  profile: GithubProfile;
  repositories: GithubRepository[];
  totalStars: number;
};

export default function Hero({ profile, repositories, totalStars }: HeroProps) {
  const latest = repositories[0];

  return (
    <section className="hero" id="top">
      <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
      <div className="hero-orbit hero-orbit-two" aria-hidden="true" />

      <div className="hero-main">
        <div className="issue-line">
          <span className="signal-dot" />
          <span>0xheycat / projects and public work</span>
          <span>·</span>
          <span>updated from GitHub</span>
        </div>

        <p className="hero-command"><span>$</span> whoami</p>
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
            rel="noreferrer"
          >
            Open GitHub <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="hero-metrics" aria-label="GitHub profile metrics">
          <div><strong>{profile.public_repos.toLocaleString()}</strong><span>public repos</span></div>
          <div><strong>{totalStars.toLocaleString()}</strong><span>repo stars</span></div>
          <div><strong>{profile.followers.toLocaleString()}</strong><span>followers</span></div>
        </div>
      </div>

      <aside className="runtime-card" aria-label="Current public profile signal">
        <div className="window-bar">
          <span className="window-dots"><i /><i /><i /></span>
          <span>profile.status</span>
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
          <div><span>focus</span><strong>MCP and developer tooling</strong></div>
          <div><span>process</span><strong>inspect → change → check</strong></div>
          <div><span>recent</span><strong>{latest?.name ?? 'public repository activity'}</strong></div>
        </div>

        <div className="runtime-status">
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>Repository data loaded from GitHub</span>
        </div>
      </aside>
    </section>
  );
}
