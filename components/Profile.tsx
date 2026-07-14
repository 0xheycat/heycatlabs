import type { GithubProfile } from '@/lib/github';
import SectionHeader from './SectionHeader';

export default function Profile({ profile }: { profile: GithubProfile }) {
  return (
    <section className="section" id="about">
      <div className="section-panel">
        <SectionHeader
          eyebrow="Profile"
          title="A focused builder profile, not a link page."
          description="This hub is designed as a clean public identity layer for GitHub and X bios."
        />
        <div className="profile-grid">
          <p className="profile-copy">
            0xheycat builds MCP infrastructure, automation workflows, developer tooling, and wallet-native product experiments. The site keeps the focus on work, systems, and public presence without generic marketing copy.
          </p>
          <div className="profile-card">
            <p className="label">GitHub bio</p>
            <p>{profile.bio || 'Developer building practical tools, experiments, and open-source systems.'}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
