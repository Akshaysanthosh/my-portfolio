import type { Metadata } from "next";

export const metadata: Metadata = { title: "Now", description: "What Akshay Pillai is working on right now." };

export default function Now() {
  return (
    <div className="page">
      <header className="page-head gridded" style={{ marginLeft: -28, marginRight: -28, paddingLeft: 28, paddingRight: 28 }}>
        <span className="label">Now · updated December 2026</span>
        <h1>
          What I&rsquo;m doing <span className="it">now.</span>
        </h1>
        <p>Waterloo &amp; Toronto, Canada.</p>
      </header>
      <div className="prose measure" style={{ marginTop: 48 }}>
        <ul>
          <li>
            Building <a href="/work/kvbranch">kvbranch</a>: fork, snapshot and roll back a local LLM&rsquo;s KV cache on
            Apple silicon.
          </li>
          <li>
            Building <a href="/work/absolute-memory">Absolute Memory</a>: a private memory for what you read, watch and
            hear, where every answer cites its source.
          </li>
          <li>Studying Applied ML and Computational Mathematics at the University of Waterloo.</li>
          <li>
            Looking for Applied AI Engineer, AI Software Engineer and Inference / ML Systems roles, in Waterloo,
            Toronto or remote. Also happy to talk with founders and investors building in AI.
          </li>
        </ul>
        <p className="meta">
          This is a <a href="https://nownownow.com/about">now page</a>.
        </p>
      </div>
    </div>
  );
}
