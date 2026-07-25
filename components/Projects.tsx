import Link from 'next/link';
import { ArrowRight, ArrowUpRight, GitFork, Star } from 'lucide-react';
import { site } from '@/data/site';
import type { GithubRepository } from '@/lib/github';
import SectionHeader from './SectionHeader';
import styles from './Projects.module.css';

const statusStyles: Record<string, string | undefined> = {
  live: styles.statusLive,
  active: styles.statusActive,
  building: styles.statusBuilding,
};

function findRepository(repositories: GithubRepository[], names: readonly string[]) {
  return repositories.find((repository) =>
    names.some((name) => name.toLowerCase() === repository.name.toLowerCase()),
  );
}

export default function Projects({
  repositories,
  githubAvailable,
}: {
  repositories: GithubRepository[];
  githubAvailable: boolean;
}) {
  return (
    <section className="section" id="systems">
      <SectionHeader
        index="01"
        eyebrow="Work"
        title="Selected work and ongoing experiments."
        description="A small set of repositories covering verification, GitHub operations, Discord tooling, and this public project index."
      />

      <div className={styles.systemsGrid}>
        {site.systems.map((system) => {
          const repository = findRepository(repositories, system.repoNames);
          const showRepositoryData = githubAvailable && repository;

          return (
            <article className={styles.systemCard} key={system.name}>
              <div className={styles.systemTopline}>
                <span className={styles.systemIndex}>{system.index}</span>
                <span className={`${styles.status} ${statusStyles[system.status] ?? ''}`}>{system.status}</span>
              </div>

              <div className={styles.systemCopy}>
                <p>{system.category}</p>
                <h3>{system.name}</h3>
                <span>{system.description}</span>
              </div>

              <div className={styles.systemCapabilities}>
                {system.capabilities.map((capability) => <span key={capability}>{capability}</span>)}
              </div>

              <footer className={styles.systemFooter}>
                <div className={styles.systemMeta}>
                  {showRepositoryData ? (
                    <>
                      <span><Star size={13} aria-hidden="true" />{repository.stargazers_count}</span>
                      <span><GitFork size={13} aria-hidden="true" />{repository.forks_count}</span>
                      <span>{repository.language ?? 'Project'}</span>
                    </>
                  ) : (
                    <span className={styles.dataNote}>GitHub stats unavailable</span>
                  )}
                </div>
                <div className={styles.systemLinks}>
                  {system.caseStudyHref ? (
                    <Link href={system.caseStudyHref}>
                      Details <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  ) : null}
                  <a href={system.href} target="_blank" rel="noreferrer" aria-label={`Open ${system.name} repository`}>
                    Repository <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </footer>
            </article>
          );
        })}
      </div>
    </section>
  );
}
