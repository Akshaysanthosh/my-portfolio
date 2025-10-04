"use client";
import avatar from "@/public/ash.jpg";
import Subscribe from "@/components/Subscribe";
import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Briefcase,
  GraduationCap,
  Github,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from "lucide-react";

type Tag = "Research" | "Product" | "Growth" | "Founder";
type Role = {
  title: string;
  org: string;
  location: string;
  start: string;
  end: string;
  bullets: string[];
  kpis?: string[];
  tags: Tag[];
};
const FILTERS: ReadonlyArray<"All" | Tag> = ["All", "Research", "Product", "Growth", "Founder"];

export default function Page() {
  const [dark, setDark] = useState(false);
  const [activeTag, setActiveTag] = useState<"All" | Tag>("All");
  const selectedTag: Tag | null = activeTag === "All" ? null : activeTag;

  const projects = [
    {
      title: "Zeta Reason",
      desc: "Open-source benchmarking platform for reasoning in LLMs.",
      tags: ["Python", "FastAPI", "PyTorch"],
    },
    {
      title: "VeilFlow",
      desc: "Geo-mobility & satellite analytics for cities and real estate.",
      tags: ["Geospatial", "Rasters", "Python"],
    },
    {
      title: "SignalLake (Relam)",
      desc: "B2B AI for revenue-signal intelligence & contextual analytics.",
      tags: ["Next.js", "Supabase", "Stripe"],
    },
  ];

  const blogPosts = [
    {
      slug: "ai-systems-that-reason",
      title: "Building AI Systems That Actually Reason",
      excerpt:
        "Approaches to evaluating chain-of-thought reasoning and why process metrics matter.",
      date: "Mar 2025",
      image:
        "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=900&fit=crop",
    },
    {
      slug: "startup-to-grad-school",
      title: "From Startup to Graduate School",
      excerpt:
        "Lessons moving from a funded IoT startup to applied research at Waterloo.",
      date: "Feb 2025",
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=900&fit=crop",
    },
    {
      slug: "product-analytics-at-scale",
      title: "Product Analytics at Scale",
      excerpt:
        "How we handled millions of daily requests during COVID peaks and stayed reliable.",
      date: "Jan 2025",
      image:
        "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&h=900&fit=crop",
    },
  ];

  const roles: Role[] = [
    {
      title: "Applied AI Researcher",
      org: "Zeta Reason",
      location: "Waterloo, Canada",
      start: "Sep 2025",
      end: "Present",
      bullets: [
        "Built open-source CoT reasoning benchmark; 1,000+ test runs",
        "Piloting 0→5 MVPs with academic AI labs; prepping NeurIPS/EMNLP",
      ],
      kpis: ["1,000+ test runs", "5 pilot labs"],
      tags: ["Research", "Product"],
    },
    {
      title: "Computational Mathematics — Applied ML Researcher",
      org: "University of Waterloo",
      location: "Waterloo, Canada",
      start: "Sep 2025",
      end: "2027",
      bullets: [
        "Research focus: computational finance and evaluation of LLM reasoning (faithfulness, calibration, robustness)."
      ],
      kpis: ["i-Comp-Data Fellow"],
      tags: ["Research"],
    },
    {
      title: "Product & Customer Analyst",
      org: "Volaris / Aislelabs (TSE: CSU)",
      location: "Toronto, Canada",
      start: "Nov 2022",
      end: "Apr 2024",
      bullets: [
        "$1M+ revenue impact via analytics & product expansion",
        "Churn framework across $6M+ accounts (−0.86% churn)",
      ],
      kpis: ["$1M+ growth", "$6M portfolio"],
      tags: ["Product", "Growth"],
    },
    {
      title: "Consulting Analyst — Product Expansion",
      org: "Confidential ($300M org)",
      location: "Waterloo, Canada",
      start: "Feb 2022",
      end: "Aug 2022",
      bullets: ["Drove 5 diligences → 1 acquisition; financial modeling & GTM"],
      kpis: ["5 diligences", "1 acquisition"],
      tags: ["Product", "Growth"],
    },
    {
      title: "Data Scientist",
      org: "InApp",
      location: "Palo Alto, USA (Remote)",
      start: "Jul 2019",
      end: "Dec 2021",
      bullets: [
        "Scaled analytics systems to millions of requests (COVID peak)",
        "Reusable analytics architecture saving 1,000+ eng. hours/project",
      ],
      kpis: ["Millions req/day", "1,000+ eng. hrs saved"],
      tags: ["Product", "Research"],
    },
    {
      title: "Co-Founder & Lead Engineer",
      org: "Infinity Lab",
      location: "Kochi, India",
      start: "Sep 2016",
      end: "Mar 2019",
      bullets: [
        "IoT/SaaS products backed by Govt. of India, NASSCOM, IIT Delhi, MIT",
        "Raised seed via KSUM; trained 200+ students in product & design",
      ],
      kpis: ["Seed funded", "200+ students trained"],
      tags: ["Founder", "Product"],
    },
  ];

  const filteredRoles = useMemo(
    () => (selectedTag ? roles.filter((r) => r.tags.includes(selectedTag)) : roles),
    [selectedTag, roles]
  );
  return (
    <div className={dark ? "dark" : ""}>
      <main className="min-h-dvh bg-[#FAFAF9] text-[#0A0A0A] dark:bg-neutral-950 dark:text-neutral-100">
        {/* Skip link */}
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 rounded-md bg-white px-3 py-2 text-sm shadow ring-2 ring-slate-700/30 dark:bg-neutral-900 dark:ring-white/30"
        >
          Skip to content
        </a>

        {/* Top nav */}
        <header className="sticky top-0 z-40 border-b border-stone-200/70 bg-[#FAFAF9]/80 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-950/70">
          <nav
            aria-label="Primary"
            className="mx-auto grid w-full max-w-[1160px] grid-cols-12 items-center gap-4 px-4 py-3 md:px-6"
          >
            <div className="col-span-8 md:col-span-3">
              <a
                href="/"
                className="text-base font-semibold tracking-tight"
                aria-label="Akshay Pillai home"
              >
                Ash Pillai
              </a>
            </div>

            <ul className="col-span-12 hidden justify-center gap-6 text-sm text-slate-700 md:col-span-7 md:flex dark:text-slate-300">
              <li><a className="hover:text-slate-900 dark:hover:text-white" href="#work">Work</a></li>
              <li><a className="hover:text-slate-900 dark:hover:text-white" href="/blog">Blog</a></li>
              <li><a className="hover:text-slate-900 dark:hover:text-white" href="#career">Career</a></li>
              <li><a className="hover:text-slate-900 dark:hover:text-white" href="#contact">Contact</a></li>
            </ul>

            <div className="col-span-4 flex items-center justify-end gap-2 md:col-span-2">
              <button
                type="button"
                aria-label="Toggle dark mode"
                onClick={() => setDark((v) => !v)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-stone-200 bg-white text-slate-700 shadow-sm transition hover:bg-stone-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-700/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF9] dark:border-neutral-800 dark:bg-neutral-900 dark:text-slate-100 dark:hover:bg-neutral-800 dark:focus-visible:ring-white/30 dark:focus-visible:ring-offset-neutral-950"
              >
                {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              </button>
            </div>
          </nav>
        </header>

        {/* Hero */}
        <section id="content" className="mx-auto grid w-full max-w-[1160px] grid-cols-12 items-center gap-y-12 px-4 pb-20 pt-12 md:gap-x-8 md:px-6 md:pb-28 md:pt-16">
          <div className="col-span-12 md:col-span-7">
            <h1 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              Building practical AI systems & clean products.
            </h1>
            <p className="mt-4 max-w-[60ch] text-[1.05rem] leading-7 text-slate-700 dark:text-slate-300">
              I’m Akshay “Ash” Pillai—applied ML researcher and product-minded builder.
              I love working at the edge of ML research, experiments, and products — now at Waterloo, exploring reasoning and evaluation.
            </p>

            {/* Hero section form */}
            <form
              action="https://formspree.io/f/mzzjdjbz"
              method="POST"
              className="mt-8 flex w-full max-w-xl gap-2 rounded-lg border border-stone-200 bg-white p-2 shadow-sm ring-1 ring-black/5 transition focus-within:ring-2 focus-within:ring-slate-700/30 dark:border-neutral-800 dark:bg-neutral-900 dark:ring-white/10 dark:focus-within:ring-white/30"
            >
              <input type="text" name="website" className="hidden" tabIndex={-1} autoComplete="off" />
              <input type="hidden" name="source" value="homepage-hero" />
              <label htmlFor="email" className="sr-only">
                Email address
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                placeholder="Your email"
                className="flex-1 rounded-md border-none bg-transparent px-3 py-2 text-base text-slate-900 placeholder:text-slate-400 focus:outline-none dark:bg-transparent dark:text-slate-100 dark:placeholder:text-slate-500"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-base font-medium text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-700/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF9] dark:bg-slate-200 dark:text-neutral-900 dark:hover:bg-slate-300 dark:focus-visible:ring-white/40 dark:focus-visible:ring-offset-neutral-950"
              >
                Subscribe
              </button>
            </form>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              No spam, ever. Occasional notes on AI, research, and product. Unsubscribe anytime.
            </p>

            <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">
              Waterloo · Zeta Reason · i-Comp-Data Fellow
            </p>
          </div>

          <div className="col-span-12 md:col-span-5 md:justify-self-end">
            <div className="relative h-[320px] w-[320px] md:h-[360px] md:w-[360px]">
              <Image
                src="/ash.jpg"
                alt="Portrait of Akshay “Ash” Pillai"
                fill
                sizes="(min-width: 768px) 360px, 320px"
                priority
                className="rounded-full object-cover ring-1 ring-stone-300 dark:ring-neutral-700 shadow"
              />
            </div>
          </div>
        </section>

        {/* Selected Work / Projects */}
        <section id="work" className="border-t border-stone-200/70 py-20 dark:border-neutral-800">
          <div className="mx-auto w-full max-w-[1160px] px-4 md:px-6">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Selected Work</h2>
              <a href="#" className="inline-flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
                View all <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {projects.map((p) => (
                <div
                  key={p.title}
                  className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm transition hover:shadow dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <h3 className="text-lg font-semibold">{p.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-700 dark:text-slate-300">{p.desc}</p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {p.tags.map((t) => (
                      <span key={t} className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-slate-200">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Blog */}
        <section id="blog" className="py-20">
          <div className="mx-auto w-full max-w-[1160px] px-4 md:px-6">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Latest Posts</h2>
              <a href="/blog" className="inline-flex items-center gap-1 text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white">
                View all <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {blogPosts.map((post) => (
                <Link
                  href={`/blog/${post.slug}`}
                  key={post.title}
                  className="group overflow-hidden rounded-lg border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-100 dark:bg-neutral-800">
                    {/* Using <img> to avoid remote image config; swap to next/image after adding domains */}
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      {post.date}
                    </div>
                    <h3 className="mt-1 text-base font-semibold leading-6 group-hover:text-slate-900 dark:group-hover:text-white">
                      {post.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-slate-700 dark:text-slate-300">
                      {post.excerpt}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Career */}
        <section id="career" className="border-t border-stone-200/70 py-20 dark:border-neutral-800">
          <div className="mx-auto w-full max-w-[1160px] px-4 md:px-6">
            <div className="mb-6 flex items-center gap-2">
              <Briefcase className="h-5 w-5 text-slate-700 dark:text-slate-300" />
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Career</h2>
            </div>

            <div className="mb-8 flex flex-wrap items-center gap-2">
              {FILTERS.map((t) => (
                <button
                  key={t}
                  onClick={() => setActiveTag(t)}
                  className={`h-9 rounded-md px-4 text-sm font-medium transition ${
                    activeTag === t
                      ? "bg-slate-900 text-white hover:bg-slate-800 dark:bg-slate-200 dark:text-neutral-900 dark:hover:bg-slate-300"
                      : "border border-stone-200 bg-white text-slate-700 hover:bg-stone-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-slate-200 dark:hover:bg-neutral-800"
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="space-y-5">
              {filteredRoles.map((r) => (
                <div
                  key={r.title + r.start}
                  className="rounded-lg border border-stone-200 bg-white p-6 shadow-sm transition hover:shadow dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-lg font-semibold">{r.title}</h3>
                    <span className="text-slate-600 dark:text-slate-300">· {r.org}</span>
                  </div>
                  <div className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    {r.location} • {r.start} — {r.end}
                  </div>
                  <ul className="mt-3 space-y-2">
                    {r.bullets.map((b, i) => (
                      <li key={i} className="pl-4 text-sm leading-6 text-slate-700 dark:text-slate-300">
                        <span className="mr-2 align-middle text-slate-400">•</span>
                        {b}
                      </li>
                    ))}
                  </ul>
                  {r.kpis?.length ? (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {r.kpis.map((k) => (
                        <span
                          key={k}
                          className="rounded-md border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-slate-200"
                        >
                          {k}
                        </span>
                      ))}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Education */}
        <section className="py-20">
          <div className="mx-auto w-full max-w-[1160px] px-4 md:px-6">
            <div className="mb-6 flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-slate-700 dark:text-slate-300" />
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Education</h2>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <h3 className="text-base font-semibold">
                  University of Waterloo — Master of Mathematics, Computational Mathematics
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  2025 — 2027 · Applied ML, reasoning evaluation, scientific computing · i-Comp-Data Fellow
                </p>
              </div>
              <div className="rounded-lg border border-stone-200 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <h3 className="text-base font-semibold">
                  APJ Abdul Kalam Technological University — B.Eng., Electronics & Communication
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                  2015 — 2019 · Christy Memorial Award (1/700) · Hackathon wins (MIT, IITs) · Led university incubator
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="border-t border-stone-200/70 py-20 dark:border-neutral-800">
          <div className="mx-auto w-full max-w-[1160px] px-4 text-center md:px-6">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Get in Touch</h2>
            <p className="mx-auto mt-2 max-w-[60ch] text-slate-700 dark:text-slate-300">
              Interested in collaborating or want to chat about AI & math?
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href="mailto:ash.pillai@uwaterloo.ca"
                className="inline-flex items-center gap-2 rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-700/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAFAF9] dark:bg-slate-200 dark:text-neutral-900 dark:hover:bg-slate-300 dark:focus-visible:ring-white/40 dark:focus-visible:ring-offset-neutral-950"
              >
                <Mail className="h-4 w-4" />
                a4santho@uwaterloo.ca
              </a>
              <a
                href="https://github.com/ashpillai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-stone-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-slate-200 dark:hover:bg-neutral-800"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/akshay-santhosh/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-stone-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-stone-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-slate-200 dark:hover:bg-neutral-800"
              >
                <Linkedin className="h-4 w-4" />
                LinkedIn
              </a>
            </div>
            <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">Would love to chat about AI/Building products/Data experients, Send me a email and lets plan a call.</p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-stone-200/70 py-10 text-sm text-slate-500 dark:border-neutral-800 dark:text-slate-400">
          <div className="mx-auto w-full max-w-[1160px] px-4 md:px-6">
            © {new Date().getFullYear()} Akshay Pillai — Built with Next.js & Tailwind
          </div>
        </footer>
      </main>
    </div>
  );
}