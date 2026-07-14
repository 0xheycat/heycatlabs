import SectionHeader from './SectionHeader';

const stack = ['TypeScript', 'React', 'Next.js', 'Node.js', 'Bun', 'MCP', 'GitHub API', 'Web3', 'Automation', 'Product UI'];

export default function TechStack() {
  return (
    <section className="section" aria-labelledby="stack">
      <div className="section-panel">
        <SectionHeader
          eyebrow="Stack"
          title="Tools used to ship"
          description="A compact snapshot of the technologies behind the work."
          id="stack"
        />
        <div className="stack-list">
          {stack.map((item) => <span key={item}>{item}</span>)}
        </div>
      </div>
    </section>
  );
}
