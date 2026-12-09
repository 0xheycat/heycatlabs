import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { site } from '@/data/site';
import type { GithubProfile } from '@/lib/github';
import styles from './Hero.module.css';

type HeroProps = {
  profile: GithubProfile;
  topRepoStars: number | null;
  prodsealVersion: string;
};

export default function Hero({ profile, topRepoStars, prodsealVersion }: HeroProps) {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.heroInner}>
        <p className={styles.eyebrow}>0xheycat · HeyCatLabs</p>
        <h1>{site.title}</h1>
        <p className={styles.heroDescription}>{site.description}</p>

        <div className={styles.heroActions}>
          <a className="button button-primary" href="#systems">
            View work <ArrowRight size={15} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="#connect">
            Contact for work
          </a>
          <a
            className={styles.ghostLink}
            href={profile.html_url}
            target="_blank"
            rel="me noreferrer"
          >
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>

        <div className={styles.proofStrip} aria-label="Highlights">
          <span>
            {topRepoStars ? `${topRepoStars}★ isometric-game-skills` : 'isometric-game-skills'}
          </span>
          <i aria-hidden="true" />
          <span>prodseal v{prodsealVersion}</span>
          <i aria-hidden="true" />
          <a href="#connect" className={styles.availLink}>
            {site.contact.availability}
          </a>
        </div>
      </div>
    </section>
  );
}
