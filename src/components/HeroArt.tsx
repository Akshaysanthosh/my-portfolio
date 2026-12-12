// Hero decoration: a ribbon of superimposed sine waves drifting through the
// background (also reused behind the contact band).

const TAU = Math.PI * 2;
const f = (n: number) => n.toFixed(1);

// ---------- Background waves ---------------------------------------------

const W = 1440; // one period of every wave, so the drift loops seamlessly
const H = 780;

// Sum of sines, drawn over two periods (0 → 2W) so it can slide left by W.
function wave(base: number, terms: [amp: number, cycles: number, phase: number][]) {
  let d = "";
  for (let x = 0; x <= 2 * W; x += 8) {
    let y = base;
    for (const [a, k, p] of terms) y += a * Math.sin((k * TAU * x) / W + p);
    d += `${x ? "L" : "M"}${x} ${f(y)}`;
  }
  return d;
}

// A ribbon: many lines whose phase shifts a little each step.
const RIBBON = Array.from({ length: 16 }, (_, i) =>
  wave(470 + i * 5, [
    [70, 1, i * 0.11],
    [22, 3, 1.3 + i * 0.2],
    [6, 7, i * 0.4],
  ]),
);

const LONE = [
  wave(150, [[26, 2, 0.6], [8, 5, 2]]),
  wave(690, [[18, 3, 2.2], [10, 1, 0.4]]),
];
const ACCENT = wave(520, [[64, 1, 0.9], [30, 2, 2.6], [8, 6, 1]]);

export function HeroBackdrop() {
  return (
    <div className="hero-backdrop gridded" aria-hidden>
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className="waves">
        <g className="drift slow">
          {LONE.map((d) => (
            <path key={d} d={d} className="w-lone" />
          ))}
        </g>
        <g className="drift">
          {RIBBON.map((d) => (
            <path key={d} d={d} className="w-line" />
          ))}
        </g>
        <g className="drift fast">
          <path d={ACCENT} className="w-accent" />
        </g>
      </svg>
    </div>
  );
}

// The same drifting ribbon on its own, for the contact band.
export function Waves({ className = "" }: { className?: string }) {
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={`waves ${className}`} aria-hidden>
      <g className="drift">
        {RIBBON.map((d) => (
          <path key={d} d={d} className="w-line" />
        ))}
      </g>
      <g className="drift fast">
        <path d={ACCENT} className="w-accent" />
      </g>
    </svg>
  );
}
