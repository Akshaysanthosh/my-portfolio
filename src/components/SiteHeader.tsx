"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const NAV = [
  { href: "/work", label: "Work" },
  { href: "/blog", label: "Writing" },
  { href: "/now", label: "Now", hideSm: true },
];

export default function SiteHeader() {
  const path = usePathname();
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`}>
      <div className="page">
        <Link href="/" className="wordmark" aria-label="Akshay Pillai, home">
          <span className="mark" aria-hidden>
            a
          </span>
          Akshay Pillai
        </Link>
        <nav className="nav" aria-label="Primary">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              className={n.hideSm ? "hide-sm" : undefined}
              aria-current={path.startsWith(n.href) ? "page" : undefined}
            >
              {n.label}
            </Link>
          ))}
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
