import { GitFork, Star, UsersRound } from 'lucide-react';
import type { GithubProfile, GithubRepository } from '@/lib/github';
import SectionHeader from './SectionHeader';

export default function GitHubStats({
  profile,
  repositories,
  totalStars,
}: {
  profile: GithubProfile;
  repositories: GithubRepository[];
  totalStars: number;
}) {
  const totalForks = repositories.reduce((sum, repository) => sum + repository.forks_count, 0);
  const languages = new Set(repositories.map((repository) => repository.language).filter(Boolean));

  const stats = [
    { label: 'Repositories', value: profile.public_repos, icon: GitFork },
    { label: 'Stars', value: totalStars, icon: Star },
    { label: 'Forks', value: totalForks, icon: GitFork },
    { label: 'Followers', value: profile.followers, icon: UsersRound },
  ];

  return (
    <section className="section" aria-labelledby="github-stats">
      <div className="section-panel">
        <SectionHeader
          eyebrow="GitHub"
          title="Live development signal"
          description={`${languages.size || 'Multiple'} languages and active repositories are summarized from the public GitHub API.`}
          id="github-stats"
        />
        <div className="stats-grid">
          {stats.map(({ label, value, icon: Icon }) => (
            <div className="stat-card" key={label}>
              <Icon size={22} aria-hidden="true" />
              <strong>{value.toLocaleString()}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
