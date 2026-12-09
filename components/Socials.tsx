import { ArrowUpRight, Clock, FileText, Heart } from 'lucide-react';
import { site } from '@/data/site';
import { brandIcons } from './BrandIcons';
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

      <div className={styles.servicesGrid} aria-label="Consulting and engineering services">
        {site.services.map((service) => (
          <article key={service.title} className={styles.serviceCard}>
            <span>{service.index}</span>
            <h3>{service.title}</h3>
            <p>{service.detail}</p>
          </article>
        ))}
      </div>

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

      <ul className={styles.connectIcons}>
        {site.profiles.map(({ label, href, handle, icon }) => {
          const Icon = brandIcons[icon];

          return (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="me noreferrer"
                className={styles.connectIconLink}
                aria-label={`${label} (${handle})`}
                title={`${label} · ${handle}`}
              >
                <Icon size={20} />
                <span className={styles.connectIconLabel}>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
