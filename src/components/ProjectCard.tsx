import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Artifact from "./Artifact";
import type { Project } from "@/lib/content";

export default function ProjectCard({ p, size = "" }: { p: Project; size?: "" | "wide" | "feature" }) {
  const live = /live|pypi/i.test(p.status);
  return (
    <Link href={`/work/${p.slug}`} className={`card reveal ${size} tone-${p.group === "research" ? "research" : "build"}`}>
      <span className="go" aria-hidden>
        <ArrowUpRight size={15} strokeWidth={1.75} />
      </span>
      <div className="art">
        <Artifact slug={p.slug} />
      </div>
      <div className="body">
        <div>
          <div className="top">
            <span className="meta">{p.year}</span>
            <span className={`chip${live ? " live" : ""}`}>{p.status}</span>
          </div>
          <h3>{p.title}</h3>
          <p className="desc">{p.summary}</p>
        </div>
        {size === "feature" && p.numbers.length ? (
          <div className="feature-nums">
            {p.numbers.slice(0, 3).map((n) => (
              <div key={n.l}>
                <b>{n.n}</b>
                <span>{n.l}</span>
              </div>
            ))}
          </div>
        ) : p.metric ? (
          <span className="metric">{p.metric}</span>
        ) : null}
      </div>
    </Link>
  );
}
