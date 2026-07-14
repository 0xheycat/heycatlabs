import { ArrowUpRight } from 'lucide-react';
import { site } from '@/data/site';
import SectionHeader from './SectionHeader';

export default function Socials() {
  return (
    <section className="section" aria-labelledby="social-presence">
      <div className="section-panel">
        <SectionHeader
          eyebrow="Presence"
          title="Public profiles"
          description="Direct profile links only. No Linktree embed, no duplicate profile page behavior."
          id="social-presence"
        />
        <div className="social-grid">
          {site.profiles.map(({ label, href, handle, icon: Icon }) => (
            <a key={label} href={href} target="_blank" rel="noreferrer">
              <span className="social-icon"><Icon size={20} aria-hidden="true" /></span>
              <span><strong>{label}</strong><small>{handle}</small></span>
              <ArrowUpRight className="social-arrow" size={18} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
