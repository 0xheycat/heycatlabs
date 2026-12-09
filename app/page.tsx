import Activity from '@/components/Activity';
import CurrentFocus from '@/components/CurrentFocus';
import Hero from '@/components/Hero';
import PageShell from '@/components/PageShell';
import Projects from '@/components/Projects';
import Socials from '@/components/Socials';
import Workflow from '@/components/Workflow';
import { site } from '@/data/site';
import { getGithubProfile, getGithubRepositories } from '@/lib/github';
import { getNpmPackageStats } from '@/lib/npm';
import { SITE_URL } from '@/lib/seo';

export default async function Home() {
  const [profileResult, repositoryResult, prodsealNpm] = await Promise.all([
    getGithubProfile(),
    getGithubRepositories(),
    getNpmPackageStats('prodseal', '1.0.1'),
  ]);

  const profile = profileResult.data;
  const repositories = repositoryResult.data;
  const githubAvailable = profileResult.available && repositoryResult.available;

  const publicRepositories = repositories
    .filter((repository) => !repository.fork && !repository.archived)
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime());

  const totalStars = publicRepositories.reduce(
    (sum, repository) => sum + repository.stargazers_count,
    0,
  );
  const isometricRepo = publicRepositories.find(
    (repository) => repository.name.toLowerCase() === 'isometric-game-skills',
  );
  const languageCount = new Set(
    publicRepositories
      .map((repository) => repository.language)
      .filter((language): language is string => Boolean(language)),
  ).size;
  const liveToolsCount = site.systems.filter(
    (system) => system.status === 'live' || Boolean(system.liveHref),
  ).length;

  const profileJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: SITE_URL,
    name: '0xheycat — Projects and Public Work',
    mainEntity: {
      '@type': 'Person',
      name: '0xheycat',
      alternateName: 'HeyCat',
      url: SITE_URL,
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
        topRepoStars={githubAvailable && isometricRepo ? isometricRepo.stargazers_count : null}
        prodsealVersion={prodsealNpm.version}
      />
      <Projects
        repositories={publicRepositories}
        githubAvailable={githubAvailable}
        prodsealNpm={prodsealNpm}
      />
      <CurrentFocus />
      <Workflow />
      <Activity
        repositories={publicRepositories.slice(0, 6)}
        totalStars={totalStars}
        languageCount={languageCount}
        liveToolsCount={liveToolsCount}
        githubAvailable={githubAvailable}
      />
      <Socials />
    </PageShell>
  );
}
