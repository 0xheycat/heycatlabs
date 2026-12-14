import { ArrowUpRight, Clock, FileText, Heart } from 'lucide-react';
import { HoverGlideGrid, SocialHighlightCards } from '@/components/microkit';
import { site } from '@/data/site';
import ContactForm from './ContactForm';
import SectionHeader from './SectionHeader';
import styles from './Socials.module.css';

export default function Socials() {
  return (
    <section className="section" id="connect">
      <SectionHeader
        index="04"
        eyebrow="Work Together"
        title="Start a project or support open-source work."
        description="Available for select engineering engagements in MCP servers, AI agent QA, and web3 tooling—or support ongoing open-source work on GitHub."
      />

      <HoverGlideGrid
        className={styles.servicesGrid}
        ariaLabel="Consulting and engineering services"
      >
        {site.services.map((service) => (
          <article key={service.title} className={styles.serviceCard} data-glide-card="">
            <span>{service.index}</span>
            <h3>{service.title}</h3>
            <p>{service.detail}</p>
          </article>
        ))}
      </HoverGlideGrid>

      <div className={styles.inquiryGrid}>
        <div className={styles.inquirySidebar}>
          <div className={styles.collabBadges}>
            <span className={styles.availBadge}>{site.contact.availability}</span>
            <span className={styles.collabBadge}>
              <Clock size={13} aria-hidden="true" />
              {site.contact.timezone}
            </span>
          </div>
          <h3>Contact for work</h3>
          <p>
            Share your repo, architecture constraints, or audit goals. {site.contact.responseWindow}.
          </p>
          <div className={styles.sidebarActions}>
            <a
              href={site.contact.sponsorUrl}
              target="_blank"
              rel="noreferrer"
              className={`${styles.collabBtn} ${styles.sponsorBtn}`}
            >
              <Heart size={14} aria-hidden="true" />
              <span>Sponsor on GitHub</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
            <a href="/llms.txt" className={styles.collabBtn}>
              <FileText size={14} aria-hidden="true" />
              <span>AI Directory (/llms.txt)</span>
            </a>
          </div>
        </div>

        <div className={styles.inquiryPanel}>
          <ContactForm />
        </div>
      </div>

      <SocialHighlightCards profiles={site.profiles} />
    </section>
  );
}
