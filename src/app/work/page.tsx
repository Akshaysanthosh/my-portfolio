import type { Metadata } from "next";
import ProjectCard from "@/components/ProjectCard";
import IndexList from "@/components/IndexList";
import { getProjects } from "@/lib/content";

export const metadata: Metadata = {
  title: "Work",
  description: "Products, research and engineering by Akshay Pillai, with the numbers behind each one.",
};

export default function WorkIndex() {
  const projects = getProjects();
  const building = projects.filter((p) => p.group === "building");
  const research = projects.filter((p) => p.group === "research");
  const earlier = projects.filter((p) => p.group === "earlier");
  return (
    <div className="page">
      <header className="page-head gridded" style={{ marginLeft: -28, marginRight: -28, paddingLeft: 28, paddingRight: 28 }}>
        <span className="label">Work · {projects.length} projects</span>
        <h1>
          Everything, <span className="it">with receipts.</span>
        </h1>
        <p>Each project links to its code or product, the numbers behind it, and what it doesn&rsquo;t do yet.</p>
      </header>

      <section className="section" style={{ paddingTop: 56 }}>
        <div className="section-head">
          <div>
            <span className="label">01 · Building</span>
          </div>
        </div>
        <div className="cards">
          {building.map((p, i) => (
            <ProjectCard key={p.slug} p={p} size={i === 0 ? "feature" : i < 3 ? "wide" : ""} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="label">02 · Research &amp; engineering</span>
          </div>
        </div>
        <div className="cards">
          {research.map((p) => (
            <ProjectCard key={p.slug} p={p} size="wide" />
          ))}
        </div>
      </section>

      {earlier.length ? (
        <section className="section">
          <div className="section-head">
            <div>
              <span className="label">03 · Earlier</span>
            </div>
          </div>
          <IndexList projects={earlier} />
        </section>
      ) : null}
    </div>
  );
}
