import type { Metadata } from "next";
import Link from "next/link";
import Subscribe from "@/components/Subscribe";
import PostTile from "@/components/PostTile";
import { getPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Writing",
  description: "Notes on AI systems, evaluation and building products, by Akshay Pillai.",
};

export default function WritingIndex() {
  const posts = getPosts();
  return (
    <div className="page">
      <header className="page-head gridded" style={{ marginLeft: -28, marginRight: -28, paddingLeft: 28, paddingRight: 28 }}>
        <span className="label">Writing · {posts.length} essays</span>
        <h1>
          Notes from the <span className="it">workbench.</span>
        </h1>
        <p>
          On AI systems, evaluation and building products. Also by <a href="/rss.xml" style={{ borderBottom: "1px solid var(--rule-2)" }}>RSS</a>.
        </p>
      </header>
      <div className="post-tiles" style={{ marginTop: 40 }}>
        {posts.map((p) => (
          <PostTile key={p.slug} p={p} />
        ))}
      </div>
      <Subscribe source="writing" />
    </div>
  );
}
