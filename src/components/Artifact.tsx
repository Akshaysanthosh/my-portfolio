// Hand-drawn diagrams, one per project. Each explains the core idea at a glance,
// in the site's ink / muted / accent palette (orange accents on white panels; see `.art` in globals.css).

const W = 480;
const H = 300;

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={label}>
      {children}
    </svg>
  );
}

function KVBranch() {
  const trunk = Array.from({ length: 14 }, (_, i) => i);
  const branches = Array.from({ length: 8 }, (_, i) => i);
  const forkX = 236;
  return (
    <Frame label="A shared KV-cache prefix forking into eight branches">
      <text x="34" y="62" fontSize="10">shared prefix · stored once</text>
      {trunk.map((i) => (
        <rect key={i} x={34 + i * 14} y={142} width={10} height={16} rx={2} className="fill-ink" opacity={0.9 - i * 0.03} />
      ))}
      {branches.map((b) => {
        const y = 48 + b * 29;
        const hl = b === 5;
        return (
          <g key={b} className="hover-rise">
            <path
              d={`M${forkX} 150 C ${forkX + 40} 150, ${forkX + 40} ${y}, ${forkX + 80} ${y}`}
              fill="none"
              strokeWidth={hl ? 1.6 : 1}
              className={`draw ${hl ? "stroke-acc" : "stroke"}`}
              style={{ animationDelay: `${b * 70}ms` }}
            />
            {Array.from({ length: 3 + ((b * 5) % 4) }, (_, k) => (
              <rect
                key={k}
                x={forkX + 86 + k * 12}
                y={y - 6}
                width={8}
                height={12}
                rx={2}
                className={hl ? "fill-acc" : "fill"}
              />
            ))}
          </g>
        );
      })}
      <circle cx={forkX} cy={150} r={4} className="fill-acc pulse" />
      <text x="316" y="282" fontSize="10">8 branches · own tails</text>
    </Frame>
  );
}

function AbsoluteMemory() {
  const r = rng(7);
  const lines = Array.from({ length: 9 }, (_, i) => ({ i, w: 150 + r() * 120 }));
  return (
    <Frame label="Numbered passages with one cited in an answer">
      {lines.map(({ i, w }) => (
        <g key={i}>
          <text x="40" y={52 + i * 24} fontSize="9.5">
            ¶{String(i + 1).padStart(2, "0")}
          </text>
          <rect x="72" y={44 + i * 24} width={w} height={8} rx={4} className={i === 4 ? "fill-acc" : "fill"} />
        </g>
      ))}
      <path d="M 330 148 C 360 148, 352 120, 372 120" fill="none" strokeWidth={1.2} className="stroke-acc draw" />
      <g className="hover-rise">
        <rect x="318" y="70" width="132" height="98" rx="10" className="fill-bg stroke" strokeWidth={1} />
        <rect x="332" y="88" width="90" height="6" rx="3" className="fill-ink" opacity={0.85} />
        <rect x="332" y="102" width="104" height="6" rx="3" className="fill" />
        <rect x="332" y="116" width="70" height="6" rx="3" className="fill" />
        <rect x="332" y="136" width="44" height="16" rx="8" className="fill-acc" opacity={0.15} />
        <text x="340" y="147" fontSize="9" className="accent" style={{ fill: "var(--accent)" }}>
          ¶05
        </text>
      </g>
      <text x="318" y="190" fontSize="10">every answer cites</text>
    </Frame>
  );
}

function RelamAi() {
  const items = ["ARTICLE", "PDF", "PODCAST", "NOTE"];
  return (
    <Frame label="Saved articles, PDFs, podcasts and notes stacked into a library">
      {items.map((t, i) => {
        const x = 70 + i * 54;
        const y = 54 + i * 26;
        return (
          <g key={t} className="hover-rise" style={{ transitionDelay: `${i * 40}ms` }}>
            <rect x={x} y={y} width="196" height="132" rx="10" className="fill-bg stroke" strokeWidth={1} />
            <text x={x + 14} y={y + 22} fontSize="9">
              {t}
            </text>
            {t === "PODCAST" ? (
              Array.from({ length: 28 }, (_, k) => {
                const h = 6 + Math.abs(Math.sin(k * 0.9)) * 30;
                return <rect key={k} x={x + 14 + k * 6} y={y + 74 - h / 2} width={3} height={h} rx={1.5} className={k < 12 ? "fill-acc" : "fill"} />;
              })
            ) : (
              <>
                <rect x={x + 14} y={y + 36} width="140" height="7" rx="3.5" className="fill-ink" opacity={0.8} />
                <rect x={x + 14} y={y + 52} width="160" height="6" rx="3" className="fill" />
                <rect x={x + 14} y={y + 64} width="120" height="6" rx="3" className="fill" />
                <rect x={x + 14} y={y + 76} width="150" height="6" rx="3" className="fill" />
              </>
            )}
          </g>
        );
      })}
    </Frame>
  );
}

function HiringTrends() {
  const r = rng(11);
  const bars = Array.from({ length: 22 }, (_, i) => 30 + Math.pow(i / 21, 1.6) * 150 + r() * 24);
  return (
    <Frame label="Bar chart of skills ranked by number of companies hiring">
      <text x="40" y="44" fontSize="10">distinct companies hiring for skill</text>
      <line x1="40" x2="440" y1="252" y2="252" className="stroke" />
      {bars.map((h, i) => (
        <rect
          key={i}
          x={40 + i * 18}
          y={252 - h}
          width={11}
          height={h}
          rx={2}
          className={i === 19 ? "fill-acc" : i > 15 ? "fill-ink" : "fill"}
          opacity={i > 15 && i !== 19 ? 0.85 : 1}
        />
      ))}
      <text x="368" y="270" fontSize="9">
        ≥3 cos · ≤5/co
      </text>
    </Frame>
  );
}

function TorontoRent() {
  const r = rng(23);
  const pts: { x: number; y: number; hl: boolean }[] = [];
  for (let i = 0; i < 420; i++) {
    const x = 30 + r() * 420;
    const y = 30 + r() * 190;
    const shore = 200 + Math.sin(x / 60) * 14;
    if (y > shore) continue;
    const near = Math.hypot(x - 250, y - 150) < 46;
    if (!near && r() < 0.45) continue;
    pts.push({ x, y, hl: near && r() < 0.5 });
  }
  return (
    <Frame label="Dot map of rent reports along a shoreline">
      <path
        d={Array.from({ length: 49 }, (_, i) => {
          const x = i * 10;
          return `${i ? "L" : "M"}${x} ${206 + Math.sin(x / 60) * 14}`;
        }).join(" ")}
        fill="none"
        className="stroke-ink"
        strokeWidth={1}
        opacity={0.5}
      />
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.hl ? 2.6 : 1.6} className={p.hl ? "fill-acc" : "fill"} />
      ))}
      <circle cx="250" cy="150" r="46" fill="none" className="stroke-acc" strokeDasharray="3 4" />
      <text x="304" y="112" fontSize="9.5">
        median $/mo
      </text>
      <text x="40" y="262" fontSize="9.5">
        lake ontario
      </text>
    </Frame>
  );
}

function PagePulse() {
  const rows = [
    { s: " ", w: 220 },
    { s: " ", w: 180 },
    { s: "-", w: 200 },
    { s: "+", w: 236 },
    { s: " ", w: 160 },
    { s: " ", w: 210 },
    { s: "+", w: 120 },
  ];
  return (
    <Frame label="A text diff with removed and added lines">
      <text x="40" y="46" fontSize="10">
        sha a3f9…e1 → 7c21…0b
      </text>
      {rows.map((row, i) => (
        <g key={i}>
          {row.s !== " " ? (
            <rect x="34" y={62 + i * 26} width="290" height="20" rx="4" className={row.s === "+" ? "fill-acc" : "fill"} opacity={0.14} />
          ) : null}
          <text x="44" y={76 + i * 26} fontSize="11" style={row.s === "+" ? { fill: "var(--accent)" } : undefined}>
            {row.s}
          </text>
          <rect
            x="62"
            y={69 + i * 26}
            width={row.w}
            height="6"
            rx="3"
            className={row.s === "+" ? "fill-acc" : row.s === "-" ? "fill" : "fill-ink"}
            opacity={row.s === " " ? 0.55 : 1}
          />
        </g>
      ))}
      <g className="hover-rise">
        <rect x="346" y="92" width="104" height="72" rx="10" className="fill-bg stroke" />
        <text x="358" y="112" fontSize="9">
          LLM · explain
        </text>
        <rect x="358" y="124" width="76" height="5" rx="2.5" className="fill" />
        <rect x="358" y="136" width="60" height="5" rx="2.5" className="fill" />
      </g>
      <text x="346" y="186" fontSize="9">
        never gates the alert
      </text>
    </Frame>
  );
}

function H200() {
  const cols = 16;
  const rows = 9;
  return (
    <Frame label="A matrix multiply tiled into blocks">
      <text x="40" y="40" fontSize="10">
        out = x @ Wᵀ · bf16 · tiled
      </text>
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const wave = (r + c) % 7;
          const hl = r >= 3 && r <= 5 && c >= 6 && c <= 9;
          return (
            <rect
              key={`${r}-${c}`}
              x={40 + c * 25}
              y={56 + r * 25}
              width={21}
              height={21}
              rx={3}
              className={hl ? "fill-acc" : wave < 2 ? "fill-ink" : "fill"}
              opacity={hl ? 1 : wave < 2 ? 0.75 : 0.9}
            />
          );
        })
      )}
      <rect x="187" y="128" width="104" height="79" rx="5" fill="none" className="stroke-acc" strokeWidth={1.4} />
      <text x="300" y="292" fontSize="10">
        1.52× vs sglang
      </text>
    </Frame>
  );
}

function ZetaReason() {
  const pts = [0.08, 0.2, 0.33, 0.42, 0.55, 0.62, 0.7, 0.78, 0.86];
  const x0 = 60;
  const y0 = 250;
  const S = 200;
  return (
    <Frame label="Calibration curve against the diagonal">
      <line x1={x0} y1={y0} x2={x0 + S} y2={y0 - S} className="stroke" strokeDasharray="4 4" />
      <line x1={x0} y1={y0} x2={x0 + S} y2={y0} className="stroke" />
      <line x1={x0} y1={y0} x2={x0} y2={y0 - S} className="stroke" />
      <path
        d={pts.map((p, i) => `${i ? "L" : "M"}${x0 + ((i + 0.5) / pts.length) * S} ${y0 - p * S}`).join(" ")}
        fill="none"
        className="stroke-acc draw"
        strokeWidth={1.6}
      />
      {pts.map((p, i) => (
        <circle key={i} cx={x0 + ((i + 0.5) / pts.length) * S} cy={y0 - p * S} r={3} className="fill-acc" />
      ))}
      <text x={x0} y={y0 + 20} fontSize="9">
        confidence →
      </text>
      <g className="hover-rise">
        {["step 1", "step 2", "step 3", "answer"].map((s, i) => (
          <g key={s}>
            <rect x="300" y={58 + i * 44} width="140" height="30" rx="7" className={i === 3 ? "fill-acc" : "fill-bg stroke"} opacity={i === 3 ? 0.16 : 1} />
            <text x="312" y={77 + i * 44} fontSize="9.5" style={i === 3 ? { fill: "var(--accent)" } : undefined}>
              {s}
            </text>
            {i < 3 ? <line x1="370" x2="370" y1={88 + i * 44} y2={102 + i * 44} className="stroke" /> : null}
          </g>
        ))}
      </g>
    </Frame>
  );
}

function GCN() {
  const r = rng(5);
  const nodes = Array.from({ length: 34 }, (_, i) => {
    const c = i % 3;
    const cx = [140, 260, 370][c];
    const cy = [120, 190, 110][c];
    return { x: cx + (r() - 0.5) * 130, y: cy + (r() - 0.5) * 110, c };
  });
  const edges: [number, number][] = [];
  nodes.forEach((a, i) =>
    nodes.forEach((b, j) => {
      if (j > i && Math.hypot(a.x - b.x, a.y - b.y) < (a.c === b.c ? 62 : 40)) edges.push([i, j]);
    })
  );
  return (
    <Frame label="A graph of nodes in three clusters">
      {edges.map(([i, j]) => (
        <line key={`${i}-${j}`} x1={nodes[i].x} y1={nodes[i].y} x2={nodes[j].x} y2={nodes[j].y} className="stroke" />
      ))}
      {nodes.map((n, i) => (
        <circle
          key={i}
          cx={n.x}
          cy={n.y}
          r={i % 9 === 0 ? 6 : 4}
          className={n.c === 1 ? "fill-acc" : n.c === 0 ? "fill-ink" : "fill-bg stroke-ink"}
          strokeWidth={1.2}
        />
      ))}
      <text x="40" y="282" fontSize="10">
        cora · 2,708 nodes · 3 labels/class
      </text>
    </Frame>
  );
}

function DocsDrift() {
  return (
    <Frame label="A code change linked to a stale line in the docs">
      <text x="40" y="52" fontSize="10">
        git diff base...head
      </text>
      <text x="290" y="52" fontSize="10">
        README.md
      </text>
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i}>
          <rect x="40" y={66 + i * 26} width="190" height="18" rx="4" className={i === 2 ? "fill-acc" : "fill"} opacity={i === 2 ? 0.15 : 0.35} />
          <text x="48" y={79 + i * 26} fontSize="9.5" style={i === 2 ? { fill: "var(--accent)" } : undefined}>
            {i === 2 ? "+ API_TIMEOUT_MS" : ""}
          </text>
          <rect x="290" y={70 + i * 26} width={[150, 120, 160, 100, 140, 90][i]} height="8" rx="4" className="fill" opacity={i === 3 ? 1 : 0.6} />
        </g>
      ))}
      <path d="M 232 125 C 262 125, 262 152, 288 152" fill="none" className="stroke-acc draw" strokeWidth={1.4} />
      <circle cx="446" cy="152" r="9" className="fill-acc" opacity={0.18} />
      <text x="442.5" y="156" fontSize="11" style={{ fill: "var(--accent)" }}>
        !
      </text>
    </Frame>
  );
}

function InboxPulse() {
  return (
    <Frame label="Newsletters turned into structured rows">
      {[0, 1, 2].map((i) => (
        <g key={i} className="hover-rise">
          <rect x={44 + i * 12} y={70 + i * 14} width="150" height="100" rx="8" className="fill-bg stroke" />
          <path d={`M${44 + i * 12} ${70 + i * 14} L ${119 + i * 12} ${120 + i * 14} L ${194 + i * 12} ${70 + i * 14}`} fill="none" className="stroke" />
        </g>
      ))}
      <path d="M 230 140 L 270 140" className="stroke-acc" strokeWidth={1.4} />
      {["release", "pricing", "positioning", "hiring"].map((t, i) => (
        <g key={t}>
          <rect x="284" y={82 + i * 30} width="160" height="22" rx="5" className="fill-bg stroke" />
          <text x="294" y={97 + i * 30} fontSize="9.5" style={i === 1 ? { fill: "var(--accent)" } : undefined}>
            {t}
          </text>
        </g>
      ))}
    </Frame>
  );
}

function Preflight() {
  const items = ["links", "redirects", "images", "trust pages", "placeholders"];
  return (
    <Frame label="A launch checklist with one failure">
      {items.map((t, i) => (
        <g key={t}>
          <rect x="120" y={56 + i * 38} width="240" height="28" rx="7" className="fill-bg stroke" />
          <circle cx="140" cy={70 + i * 38} r="7" className={i === 3 ? "fill-acc" : "fill-ink"} opacity={i === 3 ? 1 : 0.85} />
          <text x="156" y={74 + i * 38} fontSize="10">
            {t}
          </text>
          <text x="318" y={74 + i * 38} fontSize="9.5" style={i === 3 ? { fill: "var(--accent)" } : undefined}>
            {i === 3 ? "fail" : "ok"}
          </text>
        </g>
      ))}
    </Frame>
  );
}

const MAP: Record<string, () => React.ReactElement> = {
  kvbranch: KVBranch,
  "absolute-memory": AbsoluteMemory,
  relamai: RelamAi,
  "hiring-trends": HiringTrends,
  torontorent: TorontoRent,
  pagepulse: PagePulse,
  "h200-kernel-lab": H200,
  "zeta-reason": ZetaReason,
  "gcn-reproducibility": GCN,
  "docs-drift-check": DocsDrift,
  inboxpulse: InboxPulse,
  preflight: Preflight,
};

export default function Artifact({ slug }: { slug: string }) {
  const C = MAP[slug];
  return C ? <C /> : null;
}

export function hasArtifact(slug: string) {
  return slug in MAP;
}
