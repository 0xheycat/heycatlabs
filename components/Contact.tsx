import { ArrowUpRight, AtSign, Code2 } from 'lucide-react';
import SectionHeader from './SectionHeader';

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section-panel">
        <SectionHeader
          eyebrow="Contact"
          title="Best path to reach or review the work"
          description="Use public profiles for context, repos, and updates."
        />
        <div className="contact-grid">
          <article className="contact-card">
            <Code2 size={24} aria-hidden="true" />
            <h3>Source and projects</h3>
            <p>Review repositories, experiments, and active builds directly on GitHub.</p>
            <a href="https://github.com/0xheycat" target="_blank" rel="noreferrer">Open GitHub <ArrowUpRight size={14} aria-hidden="true" /></a>
          </article>
          <article className="contact-card">
            <AtSign size={24} aria-hidden="true" />
            <h3>Updates</h3>
            <p>Follow public notes, builds, and product direction on X.</p>
            <a href="https://x.com/0xheycat" target="_blank" rel="noreferrer">Open X <ArrowUpRight size={14} aria-hidden="true" /></a>
          </article>
        </div>
      </div>
    </section>
  );
}
