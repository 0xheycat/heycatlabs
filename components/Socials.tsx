import { ArrowUpRight, Clock, FileText } from 'lucide-react';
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
        eyebrow="Collaborate & Links"
        title="Profiles, community, and direct contact."
        description="Open to MCP tooling, AI agent engineering, visual QA infrastructure, and open-source collaboration."
      />

      <div className={styles.collabStrip}>
        <div className={styles.collabInfo}>
          <span className={styles.collabBadge}>
            <Clock size={13} aria-hidden="true" />
            WIB · UTC+7 (Indonesia)
          </span>
          <p>
            Fastest reach via GitHub issues, Discord (HeyCatLabs), or X DM. Machine-readable profile available at{' '}
            <a href="/llms.txt" className={styles.inlineLink}>
              /llms.txt
            </a>
            .
          </p>
        </div>
        <div className={styles.collabActions}>
          <CopyCommandButton
            value="@0xheycat"
            label="Copy @0xheycat"
            copiedLabel="Copied"
            className={styles.collabBtn}
            ariaLabel="Copy handle @0xheycat"
          />
          <CopyCommandButton
            value="https://www.0xheycat.web.id"
            label="Copy URL"
            copiedLabel="Copied"
            className={styles.collabBtn}
            ariaLabel="Copy website URL"
          />
          <a href="/llms.txt" className={styles.collabBtn}>
            <FileText size={13} aria-hidden="true" />
            <span>/llms.txt</span>
            <ArrowUpRight size={13} aria-hidden="true" />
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
