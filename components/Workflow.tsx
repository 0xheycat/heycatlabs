import { Check, CircleDot, GitPullRequestArrow, ShieldCheck } from 'lucide-react';
import CopyCommandButton from './CopyCommandButton';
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
    title: 'Preflight',
    description: 'Run ProdSeal static scans to catch security leaks, CSS traps, and gate bypasses before commit.',
  },
  {
    number: '03',
    title: 'Verify',
    description: 'Execute typecheck, tests, lint, and production builds inside isolated workspaces.',
  },
  {
    number: '04',
    title: 'Ship',
    description: 'Attach reproducible evidence to the pull request, verify live preview, and merge cleanly.',
  },
];

const runnableCommands = [
  {
    comment: '# 1. deterministic preflight scan (zero-dependency)',
    command: 'npx prodseal scan .',
  },
  {
    comment: '# 2. headless visual & accessibility audit via Pursr',
    command: 'npx pursr audit https://www.0xheycat.web.id',
  },
  {
    comment: '# 3. fetch AI-native Markdown directory',
    command: 'curl -s https://www.0xheycat.web.id/llms.txt',
  },
];

export default function Workflow() {
  return (
    <section className={`section ${styles.workflowSection}`} id="workflow">
      <SectionHeader
        index="02"
        eyebrow="Process"
        title="How repository changes are handled."
        description="Inspect first, run deterministic preflight gates, verify in isolation, and ship with reproducible receipts."
      />

      <div className={styles.workflowLayout}>
        <div className={styles.workflowSteps}>
          {steps.map((step) => (
            <article key={step.title}>
              <span>{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </article>
          ))}
        </div>

        <div className={styles.codeWindow} aria-label="Runnable verification commands">
          <div className={styles.windowBar}>
            <span className={styles.windowDots}><i /><i /><i /></span>
            <span>preflight.sh</span>
            <ShieldCheck size={15} aria-hidden="true" />
          </div>
          <div className={styles.codeBody}>
            {runnableCommands.map((entry) => (
              <div key={entry.command} className={styles.commandBlock}>
                <p className={styles.codeComment}>{entry.comment}</p>
                <div className={styles.commandRow}>
                  <code>
                    <span className={styles.promptPrefix}>$</span> {entry.command}
                  </code>
                  <CopyCommandButton
                    value={entry.command}
                    className={styles.copyBtn}
                    ariaLabel={`Copy command ${entry.command}`}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className={styles.terminalOutput}>
            <p><CircleDot size={14} aria-hidden="true" /><span>preflight</span><strong>P0=0 · deterministic score passed</strong></p>
            <p><GitPullRequestArrow size={14} aria-hidden="true" /><span>verify</span><strong>preview build &amp; checks green</strong></p>
            <p><Check size={14} aria-hidden="true" /><span>ship</span><strong>merged &amp; live verified</strong></p>
          </div>
        </div>
      </div>
    </section>
  );
}
