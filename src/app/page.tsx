import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight, Github, Linkedin, Mail, Rss } from "lucide-react";
import portrait from "../../public/ash.jpg";
import classroom from "../../public/ash-classroom.jpg";
import ProjectCard from "@/components/ProjectCard";
import IndexList from "@/components/IndexList";
import PostTile from "@/components/PostTile";
import { SubscribeForm } from "@/components/Subscribe";
import { HeroBackdrop, Waves } from "@/components/HeroArt";
import { getPosts, getProjects } from "@/lib/content";
import { career, principles } from "@/lib/about";
import { site } from "@/lib/site";

const AREAS = [
  {
    k: "01",
    title: "Inference engines",
    body: "Fast, memory-careful LLM inference: KV-cache forking on Apple silicon and kernel benchmarking on H200s.",
    n: "10.3",
    u: "GB",
    l: "8 branches × 32K context on a MacBook",
    proof: [
      { t: "kvbranch", h: "/work/kvbranch" },
      { t: "H200 Kernel Lab", h: "/work/h200-kernel-lab" },
    ],
  },
  {
    k: "02",
    title: "Applied AI products",
    body: "Full-stack apps people use, with retrieval, citations and LLM pipelines that stay inside a budget.",
    n: "38,440",
    u: "",
    l: "job postings tracked from 361 companies",
    proof: [
      { t: "Absolute Memory", h: "/work/absolute-memory" },
      { t: "RelamAi", h: "/work/relamai" },
      { t: "Hiring Trends", h: "/work/hiring-trends" },
    ],
  },
  {
    k: "03",
    title: "AI systems & evaluation",
    body: "Deterministic pipelines, agent tooling and evaluation, with the statistics and caveats written down.",
    n: "80.4",
    u: "%",
    l: "GCN vs 55.4% MLP, reproduced over 5 seeds",
    proof: [
      { t: "PagePulse", h: "/work/pagepulse" },
      { t: "Zeta Reason", h: "/work/zeta-reason" },
      { t: "Docs Drift Check", h: "/work/docs-drift-check" },
    ],
  },
];

const ROLES = ["Applied AI Engineer", "AI Software Engineer", "Inference / ML Systems"];

const CREDS = ["University of Waterloo", "Volaris Group", "Aislelabs", "InApp", "Infinity Lab"];

export default function Home() {
  const projects = getProjects();
  const by = (s: string) => projects.find((p) => p.slug === s)!;
  const research = projects.filter((p) => p.group === "research");
  const posts = getPosts().slice(0, 4);

  return (
    <>
      <section className="hero">
        <HeroBackdrop />
        <div className="page hero-grid">
          <div>
            <span className="status-pill">
              <span className="dot" aria-hidden /> Open to new roles · Waterloo, Toronto or remote
            </span>
            <h1>
              I build AI systems, <mark className="hl">inference engines</mark> and <span className="it">applied AI products.</span>
            </h1>
            <p className="lede">
              I&rsquo;m Akshay Pillai, an AI engineer who works from the GPU up to the product: <b>fast local inference</b>,{" "}
              <b>evaluation and agent tooling</b>, and <b>full-stack AI apps</b> people actually use. Every project ships
              with its code, its benchmarks and its known limits.
            </p>
            <div className="roles">
              <span className="label">Looking for</span>
              {ROLES.map((r) => (
                <span key={r} className="role-chip">
                  {r}
                </span>
              ))}
            </div>
            <div className="hero-actions">
              <Link href="/work" className="btn">
                See the work <ArrowRight className="arrow" size={15} strokeWidth={1.75} />
              </Link>
              <a href={`mailto:${site.email}`} className="btn ghost">
                Get in touch
              </a>
              <Link href="/blog" className="btn ghost">
                Read the writing
              </Link>
            </div>
            <div className="link-pills">
              <span className="label">Find me on</span>
              <a href={site.github} className="pill">
                <span className="ic gh"><Github size={12} strokeWidth={2} /></span>GitHub
              </a>
              <a href={site.linkedin} className="pill">
                <span className="ic li"><Linkedin size={12} strokeWidth={2} /></span>LinkedIn
              </a>
              <a href={`mailto:${site.email}`} className="pill">
                <span className="ic em"><Mail size={12} strokeWidth={2} /></span>Email
              </a>
              <a href="/rss.xml" className="pill">
                <span className="ic rs"><Rss size={12} strokeWidth={2} /></span>RSS
              </a>
            </div>
          </div>
          <figure className="hero-photo">
            <span className="hero-photo-block" aria-hidden />
            <span className="hero-photo-frame">
              <Image
                src={classroom}
                alt="Akshay Pillai in front of a chalkboard of machine-learning equations"
                priority
                sizes="(max-width: 880px) 88vw, 460px"
                placeholder="blur"
              />
            </span>
          </figure>
        </div>
      </section>

      <div className="page">
        <div className="areas">
          {AREAS.map((a) => (
            <div key={a.k} className="area">
              <div className="area-top">
                <span className="area-dot" aria-hidden />
                <span className="label">
                  {a.k} · {a.title}
                </span>
              </div>
              <div className="n">
                {a.n}
                {a.u ? <small>{a.u}</small> : null}
              </div>
              <div className="l">{a.l}</div>
              <p>{a.body}</p>
              <div className="proof">
                {a.proof.map((p) => (
                  <Link key={p.h} href={p.h}>
                    {p.t}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="creds">
          <span className="label">Background</span>
          {CREDS.map((c) => (
            <span key={c} className="c">
              {c}
            </span>
          ))}
        </div>

        {/* 01 Building */}
        <section className="section tone-build" id="building">
          <div className="section-head reveal">
            <div>
              <span className="label">01 · Building</span>
              <h2>
                Products, <span className="it">shipped</span>
              </h2>
              <p>Things people can use today, from a pip-installable library to hosted apps.</p>
            </div>
            <Link href="/work" className="more">
              All work <ArrowRight size={14} strokeWidth={1.75} />
            </Link>
          </div>
          <div className="cards">
            <ProjectCard p={by("kvbranch")} size="feature" />
            <ProjectCard p={by("absolute-memory")} size="wide" />
            <ProjectCard p={by("relamai")} size="wide" />
            <ProjectCard p={by("hiring-trends")} />
            <ProjectCard p={by("torontorent")} />
            <ProjectCard p={by("pagepulse")} />
          </div>
        </section>

        {/* 02 Research */}
        <section className="section band tone-research" id="research">
          <div className="section-head reveal">
            <div>
              <span className="label">02 · Research &amp; systems</span>
              <h2>
                Measured, <span className="it">not claimed</span>
              </h2>
              <p>Kernels, evaluation and reproductions, each with the statistics and the caveats.</p>
            </div>
          </div>
          <div className="cards" style={{ marginBottom: 16 }}>
            <ProjectCard p={by("h200-kernel-lab")} size="wide" />
            <ProjectCard p={by("gcn-reproducibility")} size="wide" />
          </div>
          <IndexList projects={research.filter((p) => !["h200-kernel-lab", "gcn-reproducibility"].includes(p.slug))} start={3} />
        </section>

        {/* 03 Writing */}
        <section className="section" id="writing">
          <div className="section-head reveal">
            <div>
              <span className="label">03 · Writing</span>
              <h2>
                Notes from the <span className="it">workbench</span>
              </h2>
            </div>
            <Link href="/blog" className="more">
              All writing <ArrowRight size={14} strokeWidth={1.75} />
            </Link>
          </div>
          <div className="post-tiles">
            {posts.map((p) => (
              <PostTile key={p.slug} p={p} />
            ))}
          </div>
        </section>

        {/* 04 About */}
        <section className="section band" id="about">
          <div className="about reveal">
            <div className="about-art">
              <div className="about-block" aria-hidden />
              <figure className="about-photo">
                <Image src={portrait} alt="Akshay Pillai" sizes="(max-width: 880px) 70vw, 360px" placeholder="blur" />
              </figure>
              <div className="about-badge">
                <b>10 yrs</b>
                <span>founder → analyst → researcher</span>
              </div>
            </div>
            <div className="about-txt">
              <span className="label">04 · About</span>
              <h2>
                From a startup in Kochi to <span className="it">AI research at Waterloo</span>
              </h2>
              <p>
                I co-founded <b>Infinity Lab</b>, a seed-funded IoT and SaaS company, then spent years turning product data
                into decisions at <b>InApp</b> and <b>Volaris / Aislelabs</b>. Now I study applied ML at the{" "}
                <b>University of Waterloo</b>, where my research looks at how LLMs reason, not just what they answer.
              </p>
              <p>
                What ties it together: I like taking a fuzzy idea to something <i>measured</i> and <i>shipped</i>, whether
                that&rsquo;s an inference engine that fits on a laptop, an app people open every day, or a benchmark with
                its caveats written down.
              </p>
              <Link href="/now" className="about-link">
                What I&rsquo;m working on now <ArrowRight size={14} strokeWidth={1.75} />
              </Link>
            </div>
          </div>
        </section>

        {/* 05 Principles */}
        <section className="section" id="principles">
          <div className="section-head reveal">
            <div>
              <span className="label">05 · How I work</span>
              <h2>
                Four rules I <span className="it">build by</span>
              </h2>
            </div>
          </div>
          <div className="principles reveal">
            {principles.map((p, i) => (
              <div className="principle" key={p.title}>
                <span className="k">{String(i + 1).padStart(2, "0")}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 06 Background */}
        <section className="section band" id="background">
          <div className="section-head reveal">
            <div>
              <span className="label">06 · Background</span>
              <h2>
                Founder, analyst, <span className="it">researcher</span>
              </h2>
              <p>Ten years across a seed-funded startup, product analytics at scale, and applied ML research.</p>
            </div>
          </div>
          <div className="timeline">
            {career.map((c) => (
              <div className="tl-row reveal" key={c.role + c.org}>
                <span className="meta">{c.when}</span>
                <span>
                  <span className="role">{c.role}</span>
                  <span className="org">{c.org}</span>
                </span>
                <span className="note">{c.note}</span>
              </div>
            ))}
          </div>
        </section>

      </div>

      {/* CTA: full-width band */}
      <section className="cta-band" id="contact">
        <Waves className="band-waves" />
        <div className="page cta-inner reveal">
          <div>
            <span className="label">Contact</span>
            <h2>
              Hiring for applied AI, AI engineering or inference? <span className="it">Let&rsquo;s talk.</span>
            </h2>
            <p>I&rsquo;m looking for Applied AI, AI Software Engineering and Inference / ML Systems roles. I reply to every email.</p>
            <SubscribeForm source="home" />
          </div>
          <div className="cta-links">
            <a href={`mailto:${site.email}`}>
              Email <span className="mono">{site.email}</span>
            </a>
            <a href={site.github}>
              GitHub <ArrowUpRight size={16} strokeWidth={1.75} />
            </a>
            <a href={site.linkedin}>
              LinkedIn <ArrowUpRight size={16} strokeWidth={1.75} />
            </a>
            <a href="/rss.xml">
              RSS <ArrowUpRight size={16} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
