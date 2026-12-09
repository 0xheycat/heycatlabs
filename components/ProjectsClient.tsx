'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, ExternalLink, GitFork, Package, Star } from 'lucide-react';
import type { ProjectFilterGroup, ProjectItem } from '@/data/site';
import { formatCompactNumber } from '@/lib/format';
import styles from './Projects.module.css';

export type EnrichedProject = {
  item: ProjectItem;
  stars: number | null;
  forks: number | null;
  language: string | null;
  npmVersion: string | null;
  npmMonthlyDownloads: number | null;
};

const filterTabs: { id: ProjectFilterGroup; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'qa-skills', label: 'QA & Skills' },
  { id: 'mcp', label: 'MCP' },
  { id: 'web3', label: 'Web3' },
  { id: 'infra', label: 'Infra' },
];

const validFilterIds = new Set<ProjectFilterGroup>(filterTabs.map((tab) => tab.id));

const statusStyles: Record<string, string | undefined> = {
  live: styles.statusLive,
  active: styles.statusActive,
  building: styles.statusBuilding,
};

export default function ProjectsClient({ projects }: { projects: EnrichedProject[] }) {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterGroup>('all');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initial = params.get('category') as ProjectFilterGroup | null;
    if (initial && validFilterIds.has(initial)) {
      setActiveFilter(initial);
    }
  }, []);

  function selectFilter(next: ProjectFilterGroup) {
    setActiveFilter(next);
    const url = new URL(window.location.href);
    if (next === 'all') {
      url.searchParams.delete('category');
    } else {
      url.searchParams.set('category', next);
    }
    window.history.replaceState(null, '', url.toString());
  }

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter(({ item }) => item.filterGroup === activeFilter);

  return (
    <>
      <div className={styles.filterBar} role="group" aria-label="Filter projects by category">
        {filterTabs.map((tab) => {
          const count =
            tab.id === 'all'
              ? projects.length
              : projects.filter(({ item }) => item.filterGroup === tab.id).length;

          return (
            <button
              key={tab.id}
              type="button"
              aria-pressed={activeFilter === tab.id}
              className={`${styles.filterTab} ${activeFilter === tab.id ? styles.filterTabActive : ''}`}
              onClick={() => selectFilter(tab.id)}
            >
              <span>{tab.label}</span>
              <small>{count}</small>
            </button>
          );
        })}
      </div>

      <div className={styles.systemsGrid}>
        {visibleProjects.map(({ item, stars, forks, language, npmVersion, npmMonthlyDownloads }) => {
          const showStarBadge = typeof stars === 'number' && stars >= 5;
          const showForkBadge = showStarBadge && typeof forks === 'number' && forks > 0;
          const hasNpmStats = Boolean(npmVersion);

          return (
            <article className={styles.systemCard} key={item.name}>
              <div className={styles.systemTopline}>
                <span className={styles.systemIndex}>{item.index}</span>
                <span className={`${styles.status} ${statusStyles[item.status] ?? ''}`}>
                  {item.statusLabel ?? item.status}
                </span>
              </div>

              <div className={styles.systemCopy}>
                <p>{item.category}</p>
                <h3>{item.name}</h3>
                <span>{item.description}</span>
              </div>

              <div className={styles.systemCapabilities}>
                {item.capabilities.map((capability) => (
                  <span key={capability}>{capability}</span>
                ))}
              </div>

              <footer className={styles.systemFooter}>
                <div className={styles.systemMeta}>
                  {showStarBadge ? (
                    <>
                      <span className={styles.starHighlight}>
                        <Star size={13} aria-hidden="true" />
                        {formatCompactNumber(stars)}
                      </span>
                      {showForkBadge ? (
                        <span>
                          <GitFork size={13} aria-hidden="true" />
                          {formatCompactNumber(forks)}
                        </span>
                      ) : null}
                      {language ? <span>{language}</span> : null}
                    </>
                  ) : hasNpmStats ? (
                    <>
                      <span className={styles.proofChip}>
                        <Package size={13} aria-hidden="true" />
                        npm v{npmVersion}
                      </span>
                      {typeof npmMonthlyDownloads === 'number' && npmMonthlyDownloads > 0 ? (
                        <span>{formatCompactNumber(npmMonthlyDownloads)}/mo</span>
                      ) : null}
                      {language ? <span>{language}</span> : null}
                    </>
                  ) : (
                    <>
                      <span className={styles.proofChip}>{item.proofBadge}</span>
                      {language ? <span>{language}</span> : null}
                    </>
                  )}
                </div>

                <div className={styles.systemLinks}>
                  {item.liveHref && item.liveLabel ? (
                    <a
                      href={item.liveHref}
                      target="_blank"
                      rel="noreferrer"
                      className={styles.liveAction}
                      aria-label={`Open ${item.name} ${item.liveLabel}`}
                    >
                      {item.liveLabel} <ExternalLink size={13} aria-hidden="true" />
                    </a>
                  ) : null}
                  {item.caseStudyHref ? (
                    <Link href={item.caseStudyHref}>
                      Details <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                  ) : null}
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open ${item.name} repository`}
                  >
                    Repo <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </div>
              </footer>
            </article>
          );
        })}
      </div>
    </>
  );
}
