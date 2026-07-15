import Activity from '@/components/Activity';
import Hero from '@/components/Hero';
import PageShell from '@/components/PageShell';
import Projects from '@/components/Projects';
import Socials from '@/components/Socials';
import TechStack from '@/components/TechStack';
import Workflow from '@/components/Workflow';
import {
  getGithubProfileResult,
  getGithubRepositoriesResult,
} from '@/lib/github';

export default async function Home() {
  const [profileResult, repositoriesResult] = await Promise.all([
    getGithubProfileResult(),
    getGithubRepositoriesResult(),
  ]);

  const publicRepositories = repositoriesResult.data
    .filter((repository) => !repository.fork && !repository.archived)
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());

  const githubAvailable =
    profileResult.source === 'live' && repositoriesResult.source === 'live';

  return (
    <PageShell>
      <Hero
        profile={profileResult.data}
        repositories={publicRepositories}
        githubAvailable={githubAvailable}
      />
      <TechStack />
      <Projects repositories={publicRepositories} githubAvailable={githubAvailable} />
      <Workflow />
      <Activity
        profile={profileResult.data}
        repositories={publicRepositories.slice(0, 6)}
        githubAvailable={githubAvailable}
      />
      <Socials />
    </PageShell>
  );
}
