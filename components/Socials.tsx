import { ArrowUpRight, Clock, FileText, Heart, Mail } from 'lucide-react';
import { site } from '@/data/site';
import { brandIcons } from './BrandIcons';
import CopyCommandButton from './CopyCommandButton';
import SectionHeader from './SectionHeader';
import styles from './Socials.module.css';

export default function Socials() {
  return (
    <section className="section" id="connect">
      <SectionHeader
        index="04"
        eyebrow="Collaborate & Support"
        title="Work together or sponsor open-source tools."
        description="Available for select engineering engagements in MCP servers, AI agent QA, and web3 tooling—or support ongoing open-source work directly on GitHub."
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

      <div className={styles.collabStrip}>
        <div className={styles.collabInfo}>
          <div className={styles.collabBadges}>
            <span className={styles.availBadge}>
              <i aria-hidden="true" />
              {site.contact.availability}
            </span>
            <span className={styles.collabBadge}>
              <Clock size={13} aria-hidden="true" />
              {site.contact.timezone}
            </span>
          </div>
          <p>
            Project inquiries go directly to{' '}
            <a href={`mailto:${site.contact.email}`} className={styles.inlineLink}>
              {site.contact.email}
            </a>
            . Machine-readable profile available at{' '}
            <a href="/llms.txt" className={styles.inlineLink}>
              /llms.txt
            </a>
            .
          </p>
        </div>
        <div className={styles.collabActions}>
          <a href={`mailto:${site.contact.email}`} className={`${styles.collabBtn} ${styles.collabPrimary}`}>
            <Mail size={13} aria-hidden="true" />
            <span>Email {site.contact.email}</span>
          </a>
          <CopyCommandButton
            value={site.contact.email}
            label="Copy email"
            copiedLabel="Copied"
            className={styles.collabBtn}
            ariaLabel={`Copy email ${site.contact.email}`}
          />
          <a
            href={site.contact.sponsorUrl}
            target="_blank"
            rel="noreferrer"
            className={`${styles.collabBtn} ${styles.sponsorBtn}`}
          >
            <Heart size={13} aria-hidden="true" />
            <span>Sponsor</span>
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <a href="/llms.txt" className={styles.collabBtn}>
            <FileText size={13} aria-hidden="true" />
            <span>/llms.txt</span>
          </a>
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
                <Icon size={22} />
                <span className={styles.connectIconLabel}>{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
