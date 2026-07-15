import type { GithubProfile } from '@/lib/github';
import SectionHeader from './SectionHeader';

export default function Profile({ profile }: { profile: GithubProfile }) {
  return (
    <section className="section" id="about">
      <div className="section-panel">
        <SectionHeader
          eyebrow="Profile"
          title="Public developer identity for 0xheycat."
          description="A compact hub for source, systems, and active experiments."
        />
        <div className="profile-grid">
          <p className="profile-copy">
            0xheycat builds MCP infrastructure, automation workflows, developer tooling, and wallet-native product experiments. The page keeps the focus on technical work and public proof.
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
