import Link from "next/link";
import { site } from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page">
        <div className="footer-top">
          <span className="meta">© 2026 · Waterloo &amp; Toronto, Canada</span>
          <nav aria-label="Footer">
            <Link href="/work">Work</Link>
            <Link href="/blog">Writing</Link>
            <Link href="/now">Now</Link>
            <a href={`mailto:${site.email}`}>Email</a>
            <a href={site.github}>GitHub</a>
            <a href={site.linkedin}>LinkedIn</a>
            <a href="/rss.xml">RSS</a>
          </nav>
        </div>
        <div className="footer-mark" aria-hidden>
          Akshay Pillai
        </div>
      </div>
    </footer>
  );
}
