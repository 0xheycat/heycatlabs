import Activity from '@/components/Activity';
import Contact from '@/components/Contact';
import Experience from '@/components/Experience';
import GitHubStats from '@/components/GitHubStats';
import Hero from '@/components/Hero';
import PageShell from '@/components/PageShell';
import Profile from '@/components/Profile';
import Projects from '@/components/Projects';
import Socials from '@/components/Socials';
import TechStack from '@/components/TechStack';
import { getGithubProfile, getGithubRepositories } from '@/lib/github';

export default async function Home() {
  const [profile, repositories] = await Promise.all([
    getGithubProfile(),
    getGithubRepositories(),
  ]);

  const publicRepositories = repositories
    .filter((repository) => !repository.fork && !repository.archived)
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());

  const totalStars = publicRepositories.reduce((sum, repository) => sum + repository.stargazers_count, 0);
  const featuredRepositories = publicRepositories.slice(0, 6);

  return (
    <PageShell>
      <Hero profile={profile} stars={totalStars} />
      <Profile profile={profile} />
      <Socials />
      <Projects repositories={featuredRepositories} />
      <GitHubStats profile={profile} repositories={publicRepositories} totalStars={totalStars} />
      <Experience />
      <TechStack />
      <Activity repositories={publicRepositories.slice(0, 5)} />
      <Contact />
    </PageShell>
  );
}
