import { site } from '@/data/site';

export default function TechStack() {
  const items = [...site.stack, ...site.stack];

  return (
    <div className="stack-rail" aria-label="Technology stack">
      <div className="stack-track">
        {items.map((item, index) => (
          <span key={`${item}-${index}`}>
            {item}<i aria-hidden="true">·</i>
          </span>
        ))}
      </div>
    </div>
  );
}
