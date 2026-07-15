import Activity from '@/components/Activity';
import Hero from '@/components/Hero';
import PageShell from '@/components/PageShell';
import Projects from '@/components/Projects';
import Socials from '@/components/Socials';
import TechStack from '@/components/TechStack';
import Workflow from '@/components/Workflow';
import { getGithubProfile, getGithubRepositories } from '@/lib/github';

export default async function Home() {
  const [profile, repositories] = await Promise.all([
    getGithubProfile(),
    getGithubRepositories(),
  ]);

  const publicRepositories = repositories
    .filter((repository) => !repository.fork && !repository.archived)
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());

  const totalStars = publicRepositories.reduce(
    (sum, repository) => sum + repository.stargazers_count,
    0,
  );

  return (
    <PageShell>
      <Hero profile={profile} repositories={publicRepositories} totalStars={totalStars} />
      <TechStack />
      <Projects repositories={publicRepositories} />
      <Workflow />
      <Activity
        profile={profile}
        repositories={publicRepositories.slice(0, 6)}
        totalStars={totalStars}
      />
      <Socials />
    </PageShell>
  );
}
