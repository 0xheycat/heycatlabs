import { ArrowDown, ArrowUpRight, Github } from "lucide-react";
import type { GithubProfile } from "@/lib/github";
import { site } from "@/data/site";

type HeroProps = {
  profile: GithubProfile;
  stars: number;
};

export default function Hero({ profile, stars }: HeroProps) {
  const stats = [
    { value: profile.public_repos, label: "public repos" },
    { value: stars, label: "repo stars" },
    { value: profile.followers, label: "followers" },
  ];

  return (
    <section className="hero" id="top">
      <div className="hero-copy">
        <div className="availability"><span /> Building in public</div>
        <p className="hero-kicker">Independent developer · Web3 · Open source</p>
        <h1>I build tools that turn complex workflows into usable products.</h1>
        <p className="hero-description">{site.description}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#work">
            Explore the work <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href={profile.html_url} target="_blank" rel="noreferrer">
            <Github size={17} aria-hidden="true" /> GitHub profile <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
      </div>

      <aside className="identity-card" aria-label="0xheycat GitHub summary">
        <div className="identity-topline"><span>Identity</span><span className="live-dot">live</span></div>
        <div className="identity-person">
          <img src={profile.avatar_url} alt="0xheycat GitHub avatar" width="72" height="72" />
          <div><strong>@{profile.login}</strong><span>developer / builder</span></div>
        </div>
        <div className="identity-stats">
          {stats.map((stat) => (
            <div key={stat.label}><strong>{stat.value.toLocaleString()}</strong><span>{stat.label}</span></div>
          ))}
        </div>
        <div className="identity-terminal" aria-label="Current focus">
          <span className="prompt">$</span>
          <span>shipping agent infrastructure</span>
          <i aria-hidden="true" />
        </div>
      </aside>
    </section>
  );
}
