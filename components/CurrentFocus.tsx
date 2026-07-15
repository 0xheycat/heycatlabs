import { site } from '@/data/site';

export default function CurrentFocus() {
  return (
    <section className="focus-band" aria-labelledby="current-focus-title">
      <div className="focus-band-head">
        <span>Current focus</span>
        <h2 id="current-focus-title">Work in progress</h2>
      </div>
      <div className="focus-list">
        {site.currentFocus.map((focus, index) => (
          <article key={focus}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            <p>{focus}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
