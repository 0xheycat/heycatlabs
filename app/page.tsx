import Activity from '@/components/Activity';
import CurrentFocus from '@/components/CurrentFocus';
import Hero from '@/components/Hero';
import PageShell from '@/components/PageShell';
import Projects from '@/components/Projects';
import Socials from '@/components/Socials';
import TechStack from '@/components/TechStack';
import Workflow from '@/components/Workflow';
import { site } from '@/data/site';
import { getGithubProfile, getGithubRepositories } from '@/lib/github';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://heycatlabs.vercel.app';

export default async function Home() {
  const [profileResult, repositoryResult] = await Promise.all([
    getGithubProfile(),
    getGithubRepositories(),
  ]);

  const profile = profileResult.data;
  const repositories = repositoryResult.data;
  const githubAvailable = profileResult.available && repositoryResult.available;

  const publicRepositories = repositories
    .filter((repository) => !repository.fork && !repository.archived)
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());

  const profileJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: siteUrl,
    name: '0xheycat — Projects and Public Work',
    mainEntity: {
      '@type': 'Person',
      name: '0xheycat',
      alternateName: 'HeyCat',
      url: siteUrl,
      image: profile.avatar_url,
      description: site.description,
      sameAs: site.profiles.map((profileLink) => profileLink.href),
      knowsAbout: site.stack,
    },
  };

  return (
    <PageShell>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(profileJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Hero
        profile={profile}
        repositories={publicRepositories}
        githubAvailable={githubAvailable}
      />
      <TechStack />
      <CurrentFocus />
      <Projects repositories={publicRepositories} githubAvailable={githubAvailable} />
      <Workflow />
      <Activity
        profile={profile}
        repositories={publicRepositories.slice(0, 6)}
        githubAvailable={githubAvailable}
      />
      <Socials />
    </PageShell>
  );
}
