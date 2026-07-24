import { Check, CircleDot, GitPullRequestArrow, ShieldCheck } from 'lucide-react';
import SectionHeader from './SectionHeader';
import styles from './Workflow.module.css';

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
    <section className={`section ${styles.workflowSection}`} id="workflow">
      <SectionHeader
        index="02"
        eyebrow="Process"
        title="How repository changes are handled."
        description="Inspect first, make a focused change, run the relevant checks, and keep the result attached to the work."
      />

      <div className={styles.workflowLayout}>
        <div className={styles.workflowSteps}>
          {steps.map((step) => (
            <article key={step.title}>
              <span>{step.number}</span>
              <div><h3>{step.title}</h3><p>{step.description}</p></div>
            </article>
          ))}
        </div>

        <div className={styles.codeWindow} aria-label="Repository workflow example">
          <div className={styles.windowBar}>
            <span className={styles.windowDots}><i /><i /><i /></span>
            <span>example.ts</span>
            <ShieldCheck size={15} aria-hidden="true" />
          </div>
          <div className={styles.codeBody}>
            <p><span className={styles.codeComment}>// a simplified repository change</span></p>
            <p><span className={styles.codeKey}>const</span> result = <span className={styles.codeFn}>await</span> repo.<span className={styles.codeFn}>update</span>({'{'}</p>
            <p className={styles.indent}>scope: <span className={styles.codeString}>'focused-change'</span>,</p>
            <p className={styles.indent}>checks: [<span className={styles.codeString}>'typecheck'</span>, <span className={styles.codeString}>'build'</span>],</p>
            <p className={styles.indent}>recordResults: <span className={styles.codeKey}>true</span>,</p>
            <p>{'}'});</p>
          </div>
          <div className={styles.terminalOutput}>
            <p><CircleDot size={14} aria-hidden="true" /><span>inspect</span><strong>repository read</strong></p>
            <p><GitPullRequestArrow size={14} aria-hidden="true" /><span>change</span><strong>files committed</strong></p>
            <p><Check size={14} aria-hidden="true" /><span>check</span><strong>build passed</strong></p>
          </div>
        </div>
      </div>
    </section>
  );
}
