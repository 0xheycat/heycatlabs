import { ArrowUpRight } from 'lucide-react';
import { site } from '@/data/site';
import SectionHeader from './SectionHeader';

function ProfileGrid({ group }: { group: 'primary' | 'secondary' }) {
  const profiles = site.profiles.filter((profile) => profile.group === group);

  return (
    <div className="connect-grid">
      {profiles.map(({ label, href, handle, detail, icon: Icon }) => (
        <a key={label} href={href} target="_blank" rel="me noreferrer">
          <span className="connect-icon"><Icon size={19} aria-hidden="true" /></span>
          <div><strong>{label}</strong><small>{handle}</small><p>{detail}</p></div>
          <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      ))}
    </div>
  );
}

export default function Socials() {
  return (
    <section className="section connect-section" id="connect">
      <SectionHeader
        index="04"
        eyebrow="Links"
        title="Profiles and community links."
        description="The first group is where code and public updates live. The second group covers community, credentials, and onchain creative work."
      />

      <div className="connect-groups">
        <div className="connect-group">
          <div className="connect-group-label">
            <span>Primary</span>
            <p>Code and public updates</p>
          </div>
          <ProfileGrid group="primary" />
        </div>
        <div className="connect-group">
          <div className="connect-group-label">
            <span>Community</span>
            <p>Credentials, chat, and creative profiles</p>
          </div>
          <ProfileGrid group="secondary" />
        </div>
      </div>
    </section>
  );
}
