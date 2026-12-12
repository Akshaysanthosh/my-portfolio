import fs from "fs";
import path from "path";
import matter from "gray-matter";

const ROOT = path.join(process.cwd(), "content");

export type Post = {
  slug: string;
  title: string;
  date: Date;
  description?: string;
  tags: string[];
  content: string;
  words: number;
};

export type Bar = { label: string; value: number; display?: string; highlight?: boolean };

export type Project = {
  slug: string;
  title: string;
  summary: string;
  metric?: string;
  year: string;
  status: string;
  group: "building" | "research" | "earlier";
  order: number;
  stack: string[];
  role?: string;
  links: { label: string; href: string }[];
  numbers: { n: string; l: string }[];
  chart?: { title: string; caption?: string; bars: Bar[] };
  content: string;
};

function readDir(dir: string) {
  const full = path.join(ROOT, dir);
  if (!fs.existsSync(full)) return [];
  return fs
    .readdirSync(full)
    .filter((f) => f.endsWith(".md"))
    .map((f) => {
      const raw = fs.readFileSync(path.join(full, f), "utf8");
      const { data, content } = matter(raw);
      return { slug: f.replace(/\.md$/, ""), data, content };
    });
}

export function getPosts(): Post[] {
  return readDir("blog")
    .filter(({ data, content }) => content.trim().length > 0 && !data.draft)
    .map(({ slug, data, content }) => ({
      slug: data.slug ?? slug,
      title: data.title ?? slug,
      date: new Date(data.date),
      description: data.description,
      tags: data.tags ?? [],
      content,
      words: content.split(/\s+/).filter(Boolean).length,
    }))
    .sort((a, b) => b.date.getTime() - a.date.getTime());
}

export function getPost(slug: string) {
  return getPosts().find((p) => p.slug === slug);
}

export function getProjects(): Project[] {
  return readDir("work")
    .filter(({ data }) => !data.draft)
    .map(({ slug, data, content }) => ({
      slug,
      title: data.title,
      summary: data.summary,
      metric: data.metric,
      year: String(data.year ?? ""),
      status: data.status ?? "",
      group: data.group ?? "earlier",
      order: data.order ?? 99,
      stack: data.stack ?? [],
      role: data.role,
      links: data.links ?? [],
      numbers: data.numbers ?? [],
      chart: data.chart,
      content,
    }))
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string) {
  return getProjects().find((p) => p.slug === slug);
}

export function fmtMonth(d: Date) {
  return d.toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" });
}

export function readingTime(words: number) {
  return `${Math.max(1, Math.round(words / 230))} min`;
}
