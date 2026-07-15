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
          <span>0xheycat / public systems index</span>
          <span>·</span>
          <span>building in public</span>
        </div>

        <p className="hero-command"><span>$</span> whoami</p>
        <h1>{site.title}</h1>
        <p className="hero-description">{site.description}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#systems">
            Explore systems <ArrowDown size={16} aria-hidden="true" />
          </a>
          <a
            className="button button-secondary"
            href={profile.html_url}
            target="_blank"
            rel="noreferrer"
          >
            View source <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <div className="hero-metrics" aria-label="GitHub profile metrics">
          <div><strong>{profile.public_repos.toLocaleString()}</strong><span>public repositories</span></div>
          <div><strong>{totalStars.toLocaleString()}</strong><span>repository stars</span></div>
          <div><strong>{profile.followers.toLocaleString()}</strong><span>GitHub followers</span></div>
        </div>
      </div>

      <aside className="runtime-card" aria-label="Current runtime signal">
        <div className="window-bar">
          <span className="window-dots"><i /><i /><i /></span>
          <span>runtime.signal</span>
          <Terminal size={15} aria-hidden="true" />
        </div>

        <div className="runtime-profile">
          <img src={profile.avatar_url} alt="0xheycat GitHub avatar" width="64" height="64" />
          <div>
            <span className="runtime-label">operator</span>
            <strong>@{profile.login}</strong>
            <small>{profile.bio ?? 'Developer systems, automation, and product tooling.'}</small>
          </div>
        </div>

        <div className="runtime-lines">
          <div><span>focus</span><strong>MCP infrastructure</strong></div>
          <div><span>mode</span><strong>inspect → build → verify</strong></div>
          <div><span>latest</span><strong>{latest?.name ?? 'public repository activity'}</strong></div>
        </div>

        <div className="runtime-status">
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>Public work indexed from GitHub</span>
        </div>
      </aside>
    </section>
  );
}
