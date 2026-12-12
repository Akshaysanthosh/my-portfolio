import type { Bar } from "@/lib/content";

export default function BarChart({ title, caption, bars }: { title: string; caption?: string; bars: Bar[] }) {
  const max = Math.max(...bars.map((b) => b.value));
  return (
    <figure className="chart reveal" aria-label={title} style={{ marginLeft: 0, marginRight: 0 }}>
      <span className="label">{title}</span>
      {bars.map((b, i) => (
        <div className="bar-row" key={b.label}>
          <span className="bar-label">{b.label}</span>
          <span className="bar-track">
            <span
              className={`bar-fill${b.highlight ? " hl" : ""}`}
              style={{ width: `${Math.max(2, (b.value / max) * 76)}%`, animationDelay: `${i * 90}ms` }}
            />
            <span className="bar-value">{b.display ?? b.value}</span>
          </span>
        </div>
      ))}
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}
