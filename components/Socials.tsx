import { ArrowUpRight } from 'lucide-react';
import { site } from '@/data/site';
import SectionHeader from './SectionHeader';

export default function Socials() {
  return (
    <section className="section connect-section" id="connect">
      <SectionHeader
        index="04"
        eyebrow="Connect"
        title="Source, updates, and onchain identity."
        description="Three direct public profiles. Each one has a distinct purpose."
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
