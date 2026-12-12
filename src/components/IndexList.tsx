import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Project } from "@/lib/content";

export default function IndexList({ projects, start = 1 }: { projects: Project[]; start?: number }) {
  return (
    <div className="index-list">
      {projects.map((p, i) => (
        <Link key={p.slug} href={`/work/${p.slug}`} className={`index-row reveal tone-${p.group === "research" ? "research" : "build"}`}>
          <span className="num">{String(start + i).padStart(2, "0")}</span>
          <span className="t">{p.title}</span>
          <span className="d">{p.summary}</span>
          <span className="m">{p.metric}</span>
          <ArrowRight className="ar" size={16} strokeWidth={1.75} />
        </Link>
      ))}
    </div>
  );
}
