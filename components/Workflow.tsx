import { Check, CircleDot, GitPullRequestArrow, ShieldCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';

const steps = [
  {
    number: '01',
    title: 'Inspect',
    description: 'Read the repository, runtime state, constraints, and failure evidence before changing anything.',
  },
  {
    number: '02',
    title: 'Build',
    description: 'Apply deliberate changes in coherent batches with the smallest useful dependency surface.',
  },
  {
    number: '03',
    title: 'Verify',
    description: 'Run typecheck, tests, lint, and production build through isolated verification jobs.',
  },
  {
    number: '04',
    title: 'Ship',
    description: 'Attach evidence to the pull request, merge cleanly, and verify the default branch again.',
  },
];

export default function Workflow() {
  return (
    <section className="section workflow-section" id="workflow">
      <SectionHeader
        index="02"
        eyebrow="Workflow"
        title="Execution with evidence, not guesswork."
        description="The same operating pattern is used across MCP servers, product work, repository automation, and deployment gates."
      />

      <div className="workflow-layout">
        <div className="workflow-steps">
          {steps.map((step) => (
            <article key={step.title}>
              <span>{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </article>
          ))}
        </div>

        <div className="code-window" aria-label="Verified execution example">
          <div className="window-bar">
            <span className="window-dots"><i /><i /><i /></span>
            <span>verified-run.ts</span>
            <ShieldCheck size={15} aria-hidden="true" />
          </div>
          <div className="code-body">
            <p><span className="code-comment">// repository execution contract</span></p>
            <p><span className="code-key">const</span> run = <span className="code-fn">await</span> agent.<span className="code-fn">execute</span>({'{'}</p>
            <p className="indent">scope: <span className="code-string">'repository'</span>,</p>
            <p className="indent">mode: <span className="code-string">'verified'</span>,</p>
            <p className="indent">gates: [<span className="code-string">'typecheck'</span>, <span className="code-string">'build'</span>],</p>
            <p>{'}'});</p>
          </div>
          <div className="terminal-output">
            <p><CircleDot size={14} aria-hidden="true" /><span>inspect</span><strong>repository indexed</strong></p>
            <p><GitPullRequestArrow size={14} aria-hidden="true" /><span>patch</span><strong>changes committed</strong></p>
            <p><Check size={14} aria-hidden="true" /><span>verify</span><strong>production build passed</strong></p>
          </div>
        </div>
      </div>
    </section>
  );
}
