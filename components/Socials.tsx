import { ArrowUpRight } from 'lucide-react';
import { site } from '@/data/site';
import SectionHeader from './SectionHeader';

function ProfileGrid({ group }: { group: 'primary' | 'additional' }) {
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
        title="Profiles and places I use."
        description="Code and public identity come first. Community, credentials, and creative profiles are listed separately."
      />

      <div className="connect-groups">
        <div className="connect-group">
          <p className="connect-group-label">Primary identity</p>
          <ProfileGrid group="primary" />
        </div>
        <div className="connect-group">
          <p className="connect-group-label">Community and credentials</p>
          <ProfileGrid group="additional" />
        </div>
      </div>
    </section>
  );
}
