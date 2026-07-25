import { ArrowUpRight } from 'lucide-react';
import { site } from '@/data/site';
import SectionHeader from './SectionHeader';
import styles from './Socials.module.css';

function ProfileGrid({ group }: { group: 'primary' | 'secondary' }) {
  const profiles = site.profiles.filter((profile) => profile.group === group);

  return (
    <div className={styles.connectGrid}>
      {profiles.map(({ label, href, handle, detail, icon: Icon }) => (
        <a key={label} href={href} target="_blank" rel="me noreferrer">
          <span className={styles.connectIcon}><Icon size={19} aria-hidden="true" /></span>
          <div><strong>{label}</strong><small>{handle}</small><p>{detail}</p></div>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export default function Socials() {
  return (
    <section className="section" id="connect">
      <SectionHeader
        index="04"
        eyebrow="Links"
        title="Profiles and community links."
        description="The first group is where code and public updates live. The second group covers community, credentials, and onchain creative work."
      />

      <div className={styles.connectGroups}>
        <div className={styles.connectGroup}>
          <div className={styles.connectGroupLabel}>
            <span>Primary</span>
            <p>Code and public updates</p>
          </div>
          <ProfileGrid group="primary" />
        </div>
        <div className={styles.connectGroup}>
          <div className={styles.connectGroupLabel}>
            <span>Community</span>
            <p>Credentials, chat, and creative profiles</p>
          </div>
          <ProfileGrid group="secondary" />
        </div>
      </div>
    </section>
  );
}
