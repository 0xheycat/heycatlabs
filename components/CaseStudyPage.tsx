import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import type { CaseStudy } from '@/data/caseStudies';

export default function CaseStudyPage({ study }: { study: CaseStudy }) {
  return (
    <article className="case-study">
      <header className="case-study-hero">
        <Link className="case-study-back" href="/#systems">
          <ArrowLeft size={15} aria-hidden="true" /> Back to work
        </Link>
        <p className="case-study-eyebrow">{study.eyebrow}</p>
        <h1>{study.title}</h1>
        <p className="case-study-summary">{study.summary}</p>
        <div className="case-study-actions">
          <a className="button button-primary" href={study.repository} target="_blank" rel="noreferrer">
            Repository <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <span className="case-study-status">Status: {study.status}</span>
        </div>
      </header>

      <div className="case-study-grid">
        <section>
          <p className="case-study-label">Purpose</p>
          <h2>What it is for</h2>
          <p>{study.purpose}</p>
        </section>
        <section>
          <p className="case-study-label">Problem</p>
          <h2>Why it exists</h2>
          <p>{study.problem}</p>
        </section>
        <section>
          <p className="case-study-label">Approach</p>
          <h2>How it works</h2>
          <p>{study.approach}</p>
        </section>
      </div>

      <section className="case-study-list-section">
        <div>
          <p className="case-study-label">Responsibilities</p>
          <h2>What the project handles</h2>
        </div>
        <ul>
          {study.responsibilities.map((item) => (
            <li key={item}><CheckCircle2 size={16} aria-hidden="true" />{item}</li>
          ))}
        </ul>
      </section>

      <section className="case-study-list-section">
        <div>
          <p className="case-study-label">Evidence</p>
          <h2>Concrete implementation signals</h2>
        </div>
        <ul>
          {study.evidence.map((item) => (
            <li key={item}><CheckCircle2 size={16} aria-hidden="true" />{item}</li>
          ))}
        </ul>
      </section>

      <section className="case-study-current">
        <p className="case-study-label">Current state</p>
        <h2>Work continues in public.</h2>
        <p>{study.currentState}</p>
      </section>
    </article>
  );
}
