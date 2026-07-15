import { Check, CircleDot, GitPullRequestArrow, ShieldCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';

const steps = [
  {
    number: '01',
    title: 'Inspect',
    description: 'Read the repository, current state, constraints, and known failures before making a change.',
  },
  {
    number: '02',
    title: 'Change',
    description: 'Group related edits into a clear batch and keep the dependency surface small.',
  },
  {
    number: '03',
    title: 'Check',
    description: 'Run the typecheck, tests, lint, or production build that match the change.',
  },
  {
    number: '04',
    title: 'Review',
    description: 'Attach the results to the pull request and check the default branch after merge.',
  },
];

export default function Workflow() {
  return (
    <section className="section workflow-section" id="workflow">
      <SectionHeader
        index="02"
        eyebrow="Process"
        title="A practical workflow for repository changes."
        description="Inspect first, make a focused change, run the relevant checks, and keep the result attached to the work."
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

        <div className="code-window" aria-label="Repository workflow example">
          <div className="window-bar">
            <span className="window-dots"><i /><i /><i /></span>
            <span>repository-check.ts</span>
            <ShieldCheck size={15} aria-hidden="true" />
          </div>
          <div className="code-body">
            <p><span className="code-comment">// example repository workflow</span></p>
            <p><span className="code-key">const</span> result = <span className="code-fn">await</span> repo.<span className="code-fn">update</span>({'{'}</p>
            <p className="indent">scope: <span className="code-string">'focused-change'</span>,</p>
            <p className="indent">checks: [<span className="code-string">'typecheck'</span>, <span className="code-string">'build'</span>],</p>
            <p className="indent">recordResults: <span className="code-key">true</span>,</p>
            <p>{'}'});</p>
          </div>
          <div className="terminal-output">
            <p><CircleDot size={14} aria-hidden="true" /><span>inspect</span><strong>repository read</strong></p>
            <p><GitPullRequestArrow size={14} aria-hidden="true" /><span>change</span><strong>files committed</strong></p>
            <p><Check size={14} aria-hidden="true" /><span>check</span><strong>build passed</strong></p>
          </div>
        </div>
      </div>
    </section>
  );
}
