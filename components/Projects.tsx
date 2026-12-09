import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { site } from '@/data/site';
import type { GithubRepository } from '@/lib/github';
import type { NpmPackageStats } from '@/lib/npm';
import ProjectsClient, { type EnrichedProject } from './ProjectsClient';
import SectionHeader from './SectionHeader';
import styles from './Projects.module.css';

function findRepository(repositories: GithubRepository[], names: readonly string[]) {
  return repositories.find((repository) =>
    names.some((name) => name.toLowerCase() === repository.name.toLowerCase()),
  );
}

export default function Projects({
  repositories,
  githubAvailable,
  prodsealNpm,
}: {
  repositories: GithubRepository[];
  githubAvailable: boolean;
  prodsealNpm: NpmPackageStats;
}) {
  const enrichedProjects: EnrichedProject[] = site.systems.map((item) => {
    const repository = githubAvailable ? findRepository(repositories, item.repoNames) : undefined;
    const isProdseal = item.npmPackage === 'prodseal';

    return {
      item,
      stars: repository ? repository.stargazers_count : null,
      forks: repository ? repository.forks_count : null,
      language: repository?.language ?? null,
      npmVersion: isProdseal ? prodsealNpm.version : null,
      npmMonthlyDownloads: isProdseal ? prodsealNpm.monthlyDownloads : null,
    };
  });

  return (
    <section className="section" id="systems">
      <SectionHeader
        index="01"
        eyebrow="Work"
        title="Selected work and ongoing experiments."
        description="Production-readiness scanners, reusable agent skills, isolated MCP runtimes, visual QA, and web3 utilities."
      />

      <div className={styles.stackBanner} aria-label="AI agent engineering stack">
        <div className={styles.stackHeader}>
          <span>AI Agent Engineering Stack</span>
          <small>End-to-end verification pipeline</small>
        </div>
        <div className={styles.stackPipeline}>
          {site.stackFlow.map((node, index) => (
            <Link key={node.name} href={node.href} className={styles.stackNode}>
              <div className={styles.stackNodeTop}>
                <span>{node.step}</span>
                <small>{node.role}</small>
                {index < site.stackFlow.length - 1 ? (
                  <ArrowRight size={13} aria-hidden="true" className={styles.stackArrow} />
                ) : null}
              </div>
              <strong>{node.name}</strong>
              <p>{node.summary}</p>
            </Link>
          ))}
        </div>
      </div>

      <ProjectsClient projects={enrichedProjects} />
    </section>
  );
}
