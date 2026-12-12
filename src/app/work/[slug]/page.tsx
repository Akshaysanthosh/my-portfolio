import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import Markdown from "@/components/Markdown";
import BarChart from "@/components/BarChart";
import Artifact from "@/components/Artifact";
import Toc from "@/components/Toc";
import { getProject, getProjects } from "@/lib/content";
import { headings } from "@/lib/toc";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, openGraph: { title: p.title, description: p.summary } };
}

export default async function ProjectPage({ params }: { params: Promise<Params> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const all = getProjects();
  const i = all.findIndex((x) => x.slug === p.slug);
  const next = all[(i + 1) % all.length];
  const toc = headings(p.content);

  const facts = [
    { k: "Status", v: p.status },
    { k: "Role", v: p.role },
    { k: "Stack", v: p.stack.join(", ") },
  ].filter((f) => f.v);

  return (
    <article className={`page tone-${p.group === "research" ? "research" : "build"}`}>
      <header className="art-hero">
        <div className="crumb">
          <Link href="/work">Work</Link>
          <span>/</span>
          <span>{p.year}</span>
        </div>
        <h1>{p.title}</h1>
        <p className="lede">{p.summary}</p>

        <div className="hero-art art">
          <Artifact slug={p.slug} />
        </div>

        <div className="facts-row">
          {facts.map((f) => (
            <div key={f.k}>
              <span className="label">{f.k}</span>
              <div className="v">{f.v}</div>
            </div>
          ))}
          {p.links.length ? (
            <div>
              <span className="label">Links</span>
              <div className="v">
                {p.links.map((l, k) => (
                  <span key={l.href}>
                    {k ? " · " : ""}
                    <a href={l.href}>{l.label}</a>
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {p.numbers.length ? (
          <div className="big-nums">
            {p.numbers.map((n) => (
              <div key={n.l}>
                <span className="n">{n.n}</span>
                <span className="l">{n.l}</span>
              </div>
            ))}
          </div>
        ) : null}
      </header>

      <div className="art-body">
        <Toc items={toc} />
        <div>
          {p.chart ? <BarChart {...p.chart} /> : null}
          <Markdown>{p.content}</Markdown>
        </div>
        <div />
      </div>

      {next && next.slug !== p.slug ? (
        <Link href={`/work/${next.slug}`} className="next-link">
          <div>
            <span className="label">Next project</span>
            <div className="t">{next.title}</div>
          </div>
          <ArrowRight size={22} strokeWidth={1.5} />
        </Link>
      ) : null}
    </article>
  );
}
