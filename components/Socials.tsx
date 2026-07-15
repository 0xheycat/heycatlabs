import { ArrowUpRight } from 'lucide-react';
import { site } from '@/data/site';
import SectionHeader from './SectionHeader';

export default function Socials() {
  return (
    <section className="section connect-section" id="connect">
      <SectionHeader
        index="04"
        eyebrow="Links"
        title="Profiles and places I use."
        description="Code, short updates, community, builder credentials, and onchain profiles."
      />

      <div className="connect-grid">
        {site.profiles.map(({ label, href, handle, detail, icon: Icon }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">
            <span className="connect-icon"><Icon size={19} aria-hidden="true" /></span>
            <div><strong>{label}</strong><small>{handle}</small><p>{detail}</p></div>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        ))}
      </div>
    </section>
  );
}
