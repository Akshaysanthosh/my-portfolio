import GithubSlugger from "github-slugger";

// Same slugs rehype-slug produces for ## headings.
export function headings(md: string) {
  const slugger = new GithubSlugger();
  return md
    .split("\n")
    .filter((l) => /^##\s/.test(l))
    .map((l) => {
      const text = l.replace(/^##\s+/, "").trim();
      return { id: slugger.slug(text), text };
    });
}
