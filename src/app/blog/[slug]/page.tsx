import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Markdown from "@/components/Markdown";
import Subscribe from "@/components/Subscribe";
import Toc from "@/components/Toc";
import { fmtMonth, getPost, getPosts, readingTime } from "@/lib/content";
import { headings } from "@/lib/toc";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const p = getPost((await params).slug);
  if (!p) return {};
  return {
    title: p.title,
    description: p.description,
    openGraph: { title: p.title, description: p.description, type: "article", publishedTime: p.date.toISOString() },
  };
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const p = getPost((await params).slug);
  if (!p) notFound();
  return (
    <article className="page">
      <header className="art-hero" style={{ paddingBottom: 40, borderBottom: "1px solid var(--rule)" }}>
        <div className="crumb">
          <Link href="/blog">Writing</Link>
          <span>/</span>
          <span>
            {fmtMonth(p.date)} · {readingTime(p.words)} read
          </span>
        </div>
        <h1 className="serif-title">{p.title}</h1>
        {p.description ? <p className="lede">{p.description}</p> : null}
        <p className="meta" style={{ marginTop: 22 }}>
          By Akshay Pillai
        </p>
      </header>
      <div className="art-body">
        <Toc items={headings(p.content)} />
        <div>
          <Markdown>{p.content}</Markdown>
          <Subscribe source={`post:${p.slug}`} />
        </div>
        <div />
      </div>
    </article>
  );
}
