import type { ReactNode } from 'react';

export default function Section({ children }: { children: ReactNode }) {
  return <section className="section"><div className="section-panel">{children}</div></section>;
}
