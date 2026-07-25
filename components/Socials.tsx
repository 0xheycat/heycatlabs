import { brandIcons } from './BrandIcons';
import { site } from '@/data/site';
import SectionHeader from './SectionHeader';
import styles from './Socials.module.css';

export default function Socials() {
  return (
    <section className="section" id="connect">
      <SectionHeader
        index="04"
        eyebrow="Links"
        title="Profiles and community links."
        description="Direct links to code, updates, credentials, chat, and onchain creative work."
      />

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
