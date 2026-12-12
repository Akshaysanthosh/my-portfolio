import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fmtMonth, readingTime, type Post } from "@/lib/content";

// Small generated thumbnail per post: white panel, grey lines, one orange
// mark. The motif and its shape come from the slug, so each post keeps its own.
function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return h >>> 0;
}

export function PostThumb({ slug }: { slug: string }) {
  const h = hash(slug);
  const kind = h % 4;
  const r = (n: number) => ((h >>> (n * 3)) % 97) / 97; // stable pseudo-randoms in [0,1)
  const f = (n: number) => n.toFixed(1);

  let body: React.ReactNode;
  if (kind === 0) {
    // stacked waves
    body = Array.from({ length: 6 }, (_, i) => {
      let d = "";
      for (let x = 0; x <= 160; x += 4) {
        const y = 22 + i * 9 + 6 * Math.sin((x / 160) * Math.PI * (2 + r(1) * 2) + i * 0.5 + r(2) * 6);
        d += `${x ? "L" : "M"}${x} ${f(y)}`;
      }
      return <path key={i} d={d} className={i === 3 ? "stroke-acc" : "stroke"} strokeWidth={i === 3 ? 1.8 : 1} fill="none" />;
    });
  } else if (kind === 1) {
    // bars
    body = Array.from({ length: 10 }, (_, i) => {
      const v = 14 + 50 * Math.abs(Math.sin(i * 0.9 + r(1) * 5));
      const hl = i === 2 + (h % 6);
      return <rect key={i} x={12 + i * 14} y={f(90 - v)} width={8} height={f(v)} rx={1.5} className={hl ? "fill-acc" : "fill"} />;
    });
  } else if (kind === 2) {
    // node graph
    const pts = Array.from({ length: 9 }, (_, i) => ({
      x: 20 + ((i * 37 + (h % 50)) % 120),
      y: 16 + ((i * 23 + (h % 31)) % 62),
    }));
    body = (
      <>
        {pts.slice(1).map((p, i) => (
          <line key={i} x1={pts[i].x} y1={pts[i].y} x2={p.x} y2={p.y} className="stroke" />
        ))}
        {pts.map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={i === 4 ? 4.5 : 3} className={i === 4 ? "fill-acc" : "fill-bg stroke-ink"} />
        ))}
      </>
    );
  } else {
    // text lines with one highlighted
    const hl = 1 + (h % 4);
    body = Array.from({ length: 6 }, (_, i) => (
      <rect key={i} x={18} y={16 + i * 11} width={f(70 + 50 * r(i + 1))} height={4} rx={2} className={i === hl ? "fill-acc" : "fill"} />
    ));
  }

  return (
    <svg viewBox="0 0 160 100" className="art post-thumb" aria-hidden preserveAspectRatio="xMidYMid meet">
      {body}
    </svg>
  );
}

export default function PostTile({ p }: { p: Post }) {
  return (
    <Link href={`/blog/${p.slug}`} className="post-tile reveal">
      <div className="thumb">
        <PostThumb slug={p.slug} />
      </div>
      <div className="txt">
        <span className="meta">
          {fmtMonth(p.date)} · {p.tags[0] ?? "Essay"} · {readingTime(p.words)}
        </span>
        <h3>{p.title}</h3>
        {p.description ? <p>{p.description}</p> : null}
        <span className="go">
          Read essay <ArrowRight size={13} strokeWidth={1.75} />
        </span>
      </div>
    </Link>
  );
}
