"use client";

import Link from "next/link";
import Subscribe from "@/components/Subscribe";

export default function BlogIndex() {
  const posts = [
    {
      slug: "ai-systems-that-reason",
      title: "Building AI Systems That Actually Reason",
      date: "Mar 2025",
      excerpt:
        "Approaches to evaluating chain-of-thought reasoning and why process metrics matter.",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=900&fit=crop",
    },
    {
      slug: "startup-to-grad-school",
      title: "From Startup to Graduate School",
      date: "Feb 2025",
      excerpt:
        "Lessons moving from a funded IoT startup to applied research at Waterloo.",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=900&fit=crop",
    },
    {
      slug: "product-analytics-at-scale",
      title: "Product Analytics at Scale",
      date: "Jan 2025",
      excerpt:
        "How we handled millions of daily requests during COVID peaks and stayed reliable.",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=900&fit=crop",
    },
  ];

  return (
    <main className="mx-auto w-full max-w-[1160px] px-4 py-14 md:px-6">
      {/* Header */}
      <header className="max-w-2xl">
        <h1 className="text-4xl font-semibold tracking-tight text-slate-900 dark:text-white">
          Blog
        </h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">
          Notes on applied ML, reasoning, and product — written from the overlap
          of research and building.
        </p>
      </header>

      {/* Posts grid */}
      <section className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-neutral-800">
              <img
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {post.date}
              </div>
              <h3 className="mt-2 text-lg font-semibold leading-snug text-slate-900 transition group-hover:text-indigo-600 dark:text-slate-100 dark:group-hover:text-indigo-400">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-700 dark:text-slate-300">
                {post.excerpt}
              </p>
              <div className="mt-4 text-sm font-medium text-indigo-600 transition group-hover:underline dark:text-indigo-400">
                Read more →
              </div>
            </div>
          </Link>
        ))}
      </section>

      {/* Subscribe form */}
      <section className="mt-16">
        <Subscribe
          title="Stay in the loop"
          subtitle="Subscribe for updates on reasoning research, open-source tools, and upcoming posts."
          source="blog-index"
        />
      </section>
    </main>
  );
}