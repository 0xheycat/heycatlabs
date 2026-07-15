import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle2,
  CircleAlert,
  FolderGit2,
} from 'lucide-react';
import { site } from '@/data/site';
import type { GithubProfile, GithubRepository } from '@/lib/github';

type HeroProps = {
  profile: GithubProfile;
  repositories: GithubRepository[];
  githubAvailable: boolean;
};

export default function Hero({ profile, repositories, githubAvailable }: HeroProps) {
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
          <span>{githubAvailable ? 'GitHub data available' : 'using curated fallback data'}</span>
        </div>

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

        <div className="hero-facts" aria-label="Current work summary">
          <div>
            <span>Current focus</span>
            <strong>MCP and repository tooling</strong>
          </div>
          <div>
            <span>Recently updated</span>
            <strong>{latest?.name ?? 'Repository data unavailable'}</strong>
          </div>
          <div>
            <span>Public repositories</span>
            <strong>{githubAvailable ? profile.public_repos.toLocaleString() : '—'}</strong>
          </div>
        </div>
      </div>

      <aside className="runtime-card" aria-label="Current work">
        <div className="window-bar">
          <span className="window-dots"><i /><i /><i /></span>
          <span>Current work</span>
          <FolderGit2 size={15} aria-hidden="true" />
        </div>

        <div className="runtime-profile">
          <img src={profile.avatar_url} alt="0xheycat GitHub avatar" width="64" height="64" />
          <div>
            <span className="runtime-label">GitHub profile</span>
            <strong>@{profile.login}</strong>
            <small>{profile.bio ?? 'MCP projects, repository tooling, and web3 experiments.'}</small>
          </div>
        </div>

        <div className="runtime-lines">
          <div><span>working on</span><strong>Verification and controlled repository changes</strong></div>
          <div><span>recent repo</span><strong>{latest?.name ?? 'Unavailable'}</strong></div>
          <div><span>refresh</span><strong>Hourly when GitHub responds</strong></div>
        </div>

        <div className={`runtime-status ${githubAvailable ? '' : 'runtime-status-muted'}`}>
          {githubAvailable ? (
            <CheckCircle2 size={16} aria-hidden="true" />
          ) : (
            <CircleAlert size={16} aria-hidden="true" />
          )}
          <span>
            {githubAvailable
              ? 'Repository information loaded from GitHub.'
              : 'GitHub is temporarily unavailable. Curated project data is shown.'}
          </span>
        </div>
      </aside>
    </section>
  );
}
