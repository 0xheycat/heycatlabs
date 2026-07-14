import { Blocks, Bot, Code2 } from 'lucide-react';
import { site } from '@/data/site';
import SectionHeader from './SectionHeader';

const iconMap = {
  Bot,
  Code2,
  Blocks,
};

export default function Experience() {
  return (
    <section className="section" id="capabilities">
      <div className="section-panel">
        <SectionHeader
          eyebrow="Focus"
          title="What this profile should signal"
          description="Clear technical direction for people landing from X, GitHub, Farcaster, or project links."
        />
        <div className="capability-grid">
          {site.capabilities.map((capability) => {
            const Icon = iconMap[capability.icon];
            return (
              <article className="capability-card" key={capability.title}>
                <Icon size={25} aria-hidden="true" />
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
