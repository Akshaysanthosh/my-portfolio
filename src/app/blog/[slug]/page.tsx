import fs from "fs/promises";
import path from "path";
import matter from "gray-matter";
import { notFound } from "next/navigation";
import Link from "next/link";
import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

type FrontMatter = {
  title: string;
  slug?: string;
  date?: string;
  description?: string;
  image?: string;
  tags?: string[];
};

type Params = { slug: string };

const BLOG_DIR = path.join(process.cwd(), "content", "blog");

// Allow visiting slugs not pre-generated (we 404 only if the file is truly missing)
export const dynamicParams = true;

async function getAllSlugs(): Promise<string[]> {
  try {
    const files = await fs.readdir(BLOG_DIR);
    return files.filter((f) => f.endsWith(".md")).map((f) => f.replace(/\.md$/, ""));
  } catch {
    return [];
  }
}

async function getPost(slug: string): Promise<{ frontmatter: FrontMatter; content: string }> {
  const filePath = path.join(BLOG_DIR, `${slug}.md`);
  try {
    const raw = await fs.readFile(filePath, "utf8");
    const { data, content } = matter(raw);
    const fm = data as FrontMatter;
    if (!fm.title) fm.title = slug.replace(/-/g, " ");
    if (!fm.slug) fm.slug = slug;
    return { frontmatter: fm, content };
  } catch {
    throw new Error("POST_NOT_FOUND");
  }
}

export async function generateStaticParams() {
  const slugs = await getAllSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  try {
    const { frontmatter } = await getPost(slug);
    const title = frontmatter.title ?? slug;
    const description =
      frontmatter.description ??
      "Article by Akshay “Ash” Pillai on AI reasoning, product systems, and research.";
    const images = frontmatter.image ? [frontmatter.image] : [];
    return {
      title,
      description,
      openGraph: { title, description, images, type: "article" },
      twitter: { card: "summary_large_image", title, description, images },
    };
  } catch {
    return { title: "Post not found", description: "The requested article could not be found." };
  }
}

export default async function PostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;

  let frontmatter: FrontMatter;
  let content = "";

  try {
    ({ frontmatter, content } = await getPost(slug));
  } catch {
    return notFound();
  }

  return (
    <main className="mx-auto w-full max-w-[860px] px-4 py-12 md:px-6">
      {/* Breadcrumb */}
      <nav className="text-sm text-slate-500 dark:text-slate-400">
        <Link href="/blog" className="hover:underline">
          Blog
        </Link>
        <span className="mx-2">/</span>
        <span className="text-slate-700 dark:text-slate-300">{frontmatter.title}</span>
      </nav>

      {/* Meta */}
      {frontmatter.date ? (
        <p className="mt-3 text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400">
          {frontmatter.date}
        </p>
      ) : null}

      {/* Title */}
      <h1 className="mt-1 text-4xl font-semibold tracking-tight text-slate-900 dark:text-slate-100">
        {frontmatter.title}
      </h1>

      {/* Hero Image */}
      {frontmatter.image ? (
        <figure className="mt-6 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
          {/* Keep <img> to avoid extra Next/Image config here */}
          <img src={frontmatter.image} alt="" className="h-auto w-full object-cover" />
        </figure>
      ) : null}

      {/* Article */}
      <article
        className="
          prose prose-slate dark:prose-invert
          prose-headings:scroll-mt-24
          prose-a:underline prose-a:underline-offset-4
          prose-img:rounded-xl
          prose-code:px-1.5 prose-code:py-0.5
          prose-pre:rounded-2xl
          mt-8 max-w-none
        "
      >
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          rehypePlugins={[
            rehypeSlug,
            [
              rehypeAutolinkHeadings,
              { behavior: "wrap", properties: { className: ["no-underline"] } },
            ],
          ]}
        >
          {content}
        </ReactMarkdown>
      </article>

      {/* Back link */}
      <div className="mt-10">
        <Link
          href="/blog"
          className="text-sm font-medium text-slate-700 underline underline-offset-4 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
        >
          ← Back to Blog
        </Link>
      </div>
    </main>
  );
}