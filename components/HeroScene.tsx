/**
 * LAHMIR hero scene. One continuous golden-hour composition drawn as vector art:
 * a monumental finned tower whose podium line becomes an elevated highway that sweeps
 * to the horizon, with a louvered shaft of low sun raking across both.
 * Everything is generated from a few control points so it can be art-directed in code.
 * Swap it for a real photograph later by replacing this component's output.
 */
type P = [number, number];
const lerp = (a: P, b: P, t: number): P => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const bez = (p0: P, p1: P, p2: P, p3: P, t: number): P => {
  const m = 1 - t;
  const f = (i: 0 | 1) => m * m * m * p0[i] + 3 * m * m * t * p1[i] + 3 * m * t * t * p2[i] + t * t * t * p3[i];
  return [f(0), f(1)];
};
const pts = (a: P[]) => a.map((p) => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(" ");
// Deterministic pseudo-random so server and client render identically.
const rnd = (seed: number) => { let s = seed; return () => ((s = (s * 16807) % 2147483647) / 2147483647); };

/** A building face is a quad: bottom-left, bottom-right, top-right, top-left. */
type Quad = [P, P, P, P];

function Face({ q, id, fins, floors, base, shade, lines, finOp = 0.5, windows = 0 }: {
  q: Quad; id: string; fins: number; floors: number; base: string; shade: string; lines: string; finOp?: number; windows?: number;
}) {
  const [bl, br, tr, tl] = q;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < fins; i++) {
    const t = i / fins, w = 0.34 / fins;
    out.push(<polygon key={`f${i}`} points={pts([lerp(bl, br, t), lerp(bl, br, t + w), lerp(tl, tr, t + w), lerp(tl, tr, t)])} fill={shade} opacity={finOp} />);
  }
  for (let j = 1; j < floors; j++) {
    const s = j / floors;
    out.push(<line key={`l${j}`} x1={lerp(bl, tl, s)[0]} y1={lerp(bl, tl, s)[1]} x2={lerp(br, tr, s)[0]} y2={lerp(br, tr, s)[1]} stroke={lines} strokeWidth={1} opacity={0.28} />);
  }
  const r = rnd(id.length * 97 + fins);
  for (let k = 0; k < windows; k++) {
    const t = 0.04 + r() * 0.9, s = 0.12 + r() * 0.75;
    const a = lerp(lerp(bl, br, t), lerp(tl, tr, t), s), b = lerp(lerp(bl, br, t + 0.02), lerp(tl, tr, t + 0.02), s);
    out.push(<line key={`w${k}`} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1] - 3} stroke="#F2D9A2" strokeWidth={3} opacity={0.35 + r() * 0.45} />);
  }
  return (
    <g>
      <polygon points={pts(q)} fill={base} />
      <clipPath id={`c-${id}`}><polygon points={pts(q)} /></clipPath>
      <g clipPath={`url(#c-${id})`}>{out}</g>
    </g>
  );
}

/** Perspective road: two edge curves, lane dashes and light-trail paths derived from them. */
const A: [P, P, P, P] = [[-300, 862], [330, 792], [900, 704], [1800, 656]]; // far edge
const B: [P, P, P, P] = [[-300, 1180], [400, 960], [980, 770], [1800, 672]]; // near edge
const roadAt = (u: number, v: number): P => lerp(bez(...A, u), bez(...B, u), v);
const curve = (v: number, rev = false) => {
  const n = 48, out: P[] = [];
  for (let i = 0; i <= n; i++) out.push(roadAt(i / n, v));
  if (rev) out.reverse();
  return "M" + out.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");
};
const edgePath = (E: typeof A) => {
  const n = 48, out: P[] = [];
  for (let i = 0; i <= n; i++) out.push(bez(...E, i / n));
  return "M" + out.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" L");
};

const roadPts = [
  ...[...Array(49)].map((_, i) => bez(...A, i / 48)),
  ...[...Array(49)].map((_, i) => bez(...B, 1 - i / 48)),
].map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ");

function Dashes() {
  const N = 26, items: React.ReactNode[] = [];
  for (let k = 0; k < N; k++) {
    const s = k / N, step = 1 / N;
    const u0 = 1 - Math.pow(1 - s, 2.3), u1 = 1 - Math.pow(1 - (s + step * 0.42), 2.3);
    const half = 0.012;
    items.push(<polygon key={k} points={pts([roadAt(u0, 0.5 - half), roadAt(u1, 0.5 - half), roadAt(u1, 0.5 + half), roadAt(u0, 0.5 + half)])} fill="#D9BC82" opacity={0.2 + 0.55 * (1 - s)} />);
  }
  return <>{items}</>;
}

/**
 * Each depth plane is its own <svg> inside its own absolutely positioned div. Hero.tsx moves these divs with
 * plain CSS transforms, so the browser just slides pre-painted GPU layers around instead of repainting the
 * whole scene (blur filters, masks, hundreds of polygons) on every scroll or pointer frame.
 */
function Layer({ depth, className = "", defs, children }: { depth: number; className?: string; defs?: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className={`hero-layer ${className}`} data-depth={depth}>
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">
        {defs && <defs>{defs}</defs>}
        <g className="hero-shift">{children}</g>
      </svg>
    </div>
  );
}

const haze = (id: string) => (
  <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stopColor="#E8CF9F" stopOpacity="0" /><stop offset=".55" stopColor="#E8CF9F" stopOpacity=".42" /><stop offset="1" stopColor="#E8CF9F" stopOpacity="0" />
  </linearGradient>
);

/**
 * Light trails. The old version blurred them with an SVG filter that had to be recomputed on every animation frame;
 * stacked soft strokes give the same glow for almost no cost.
 */
function Trails() {
  const lanes = [
    { d: curve(0.28, true), core: "#FFF6DD", glow: "#FFE8B8", w: 2.6, t: 8, delay: (i: number) => i * -2.6 },
    { d: curve(0.72), core: "#F0A060", glow: "#D98A4A", w: 2.2, t: 11, delay: (i: number) => i * -3.1 - 1 },
  ];
  return (
    <g fill="none" strokeLinecap="round">
      {lanes.map((l, li) => [0, 1, 2].map((i) => {
        const style = { animationDelay: `${l.delay(i)}s`, animationDuration: `${l.t}s` };
        return (
          <g key={`${li}-${i}`}>
            <path d={l.d} pathLength={1000} strokeWidth={22} stroke={l.glow} opacity={0.14} className="trail" style={style} />
            <path d={l.d} pathLength={1000} strokeWidth={11} stroke={l.glow} opacity={0.32} className="trail" style={style} />
            <path d={l.d} pathLength={1000} strokeWidth={l.w} stroke={l.core} className="trail" style={style} />
          </g>
        );
      }))}
    </g>
  );
}

export default function HeroScene() {
  // Distant skyline silhouettes
  const sky = (seed: number, y: number, hMin: number, hMax: number, fill: string, op: number) => {
    const r = rnd(seed); const els: React.ReactNode[] = []; let x = -300;
    while (x < 1900) { const w = 22 + r() * 44, h = hMin + r() * (hMax - hMin); els.push(<rect key={x} x={x} y={y - h} width={w} height={h + 8} fill={fill} opacity={op} />); x += w + 2 + r() * 8; }
    return els;
  };

  const main: { L: Quad; R: Quad } = {
    L: [[760, 742], [1060, 655], [1074, -140], [892, -70]],
    R: [[1060, 655], [1396, 722], [1282, -50], [1074, -140]],
  };
  const left: { L: Quad; R: Quad } = {
    L: [[430, 712], [600, 684], [606, 150], [470, 190]],
    R: [[600, 684], [770, 712], [748, 130], [606, 150]],
  };
  const right: { L: Quad; R: Quad } = {
    L: [[1396, 700], [1520, 676], [1530, 280], [1410, 300]],
    R: [[1520, 676], [1720, 706], [1700, 250], [1530, 280]],
  };

  return (
    <>
      {/* Sky and sun */}
      <Layer depth={3} defs={<>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04130F" /><stop offset=".34" stopColor="#0B2F2B" /><stop offset=".56" stopColor="#2F5A4A" />
          <stop offset=".70" stopColor="#B59A68" /><stop offset=".76" stopColor="#E6C98F" /><stop offset="1" stopColor="#1B3A33" />
        </linearGradient>
        <radialGradient id="sun" cx="1260" cy="618" r="640" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE8B8" stopOpacity=".95" /><stop offset=".25" stopColor="#F0CF92" stopOpacity=".55" />
          <stop offset=".6" stopColor="#B8975A" stopOpacity=".16" /><stop offset="1" stopColor="#B8975A" stopOpacity="0" />
        </radialGradient>
        <filter id="haze-b"><feGaussianBlur stdDeviation="18" /></filter>
      </>}>
        <rect x="-400" y="-300" width="2400" height="1300" fill="url(#sky)" />
        <rect x="-400" y="-300" width="2400" height="1300" fill="url(#sun)" />
        <g opacity=".5" filter="url(#haze-b)">
          <ellipse cx="520" cy="250" rx="420" ry="12" fill="#F0CF92" opacity=".25" /><ellipse cx="1380" cy="170" rx="360" ry="10" fill="#F0CF92" opacity=".3" />
        </g>
      </Layer>

      {/* Far skyline, hazed into the light */}
      <Layer depth={8}>
        {sky(11, 668, 40, 150, "#46705F", 0.55)}
        {sky(7, 676, 30, 110, "#2A5246", 0.7)}
      </Layer>

      {/* Middle towers */}
      <Layer depth={14} defs={<>
        <linearGradient id="farFace" x1="0" y1="100" x2="0" y2="720" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#3E6A5A" /><stop offset="1" stopColor="#6E8467" />
        </linearGradient>
        {haze("haze-mid")}
      </>}>
        <Face id="rl" q={right.L} fins={8} floors={26} base="url(#farFace)" shade="#0F2E27" lines="#0A211D" finOp={0.35} />
        <Face id="rr" q={right.R} fins={10} floors={26} base="url(#farFace)" shade="#B8975A" lines="#0A211D" finOp={0.28} />
        <Face id="ll" q={left.L} fins={7} floors={22} base="#17382F" shade="#06150F" lines="#06150F" finOp={0.5} />
        <Face id="lr" q={left.R} fins={9} floors={22} base="url(#farFace)" shade="#0F2E27" lines="#0A211D" finOp={0.4} />
        <rect x="-400" y="600" width="2400" height="110" fill="url(#haze-mid)" />
      </Layer>

      {/* Monumental tower */}
      <Layer depth={22} defs={<>
        <linearGradient id="litFace" x1="0" y1="-140" x2="0" y2="740" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F3DCA8" /><stop offset=".3" stopColor="#C4A468" /><stop offset=".62" stopColor="#4C5E48" /><stop offset="1" stopColor="#10302B" />
        </linearGradient>
        <linearGradient id="darkFace" x1="0" y1="-140" x2="0" y2="740" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#12362F" /><stop offset=".5" stopColor="#0A211D" /><stop offset="1" stopColor="#040E0C" />
        </linearGradient>
        <linearGradient id="ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1C3A32" stopOpacity="0" /><stop offset=".12" stopColor="#14302A" /><stop offset=".4" stopColor="#0A1F1B" /><stop offset="1" stopColor="#030A09" />
        </linearGradient>
        {haze("haze-tower")}
      </>}>
        <Face id="ml" q={main.L} fins={10} floors={46} base="url(#darkFace)" shade="#1F5248" lines="#0D2B26" finOp={0.35} />
        <Face id="mr" q={main.R} fins={16} floors={46} base="url(#litFace)" shade="#06130F" lines="#08201B" finOp={0.58} />
        {/* Sun-struck leading edge */}
        <line x1="1060" y1="655" x2="1074" y2="-140" stroke="#FFF1CF" strokeWidth="2.2" opacity=".9" />
        {/* Ground plane and podium the road grows out of */}
        <rect x="-400" y="676" width="2400" height="300" fill="url(#ground)" />
        <polygon points="640,742 1060,655 1440,730 1440,790 640,790" fill="#07120F" opacity=".85" />
        <rect x="-400" y="640" width="2400" height="90" fill="url(#haze-tower)" opacity=".55" />
      </Layer>

      {/* Highway (static) */}
      <Layer depth={38} defs={<>
        <linearGradient id="road" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#0A1715" /><stop offset=".55" stopColor="#1A2E29" /><stop offset="1" stopColor="#4A5A48" />
        </linearGradient>
        <radialGradient id="roadGlow" cx="1250" cy="700" r="760" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#F0CF92" stopOpacity=".6" /><stop offset=".45" stopColor="#B8975A" stopOpacity=".2" /><stop offset="1" stopColor="#B8975A" stopOpacity="0" />
        </radialGradient>
      </>}>
        <polygon points={roadPts} fill="url(#road)" />
        <polygon points={roadPts} fill="url(#roadGlow)" style={{ mixBlendMode: "screen" }} />
        <path d={edgePath(A)} fill="none" stroke="#F3DCA8" strokeWidth="3" opacity=".9" />
        <path d={edgePath(B)} fill="none" stroke="#D9BC82" strokeWidth="5" opacity=".55" />
        <Dashes />
      </Layer>

      {/* Light trails: the only animated part, isolated on its own layer so nothing else repaints */}
      <Layer depth={38} className="hero-trails"><Trails /></Layer>

      {/* Raking sun through louvers: the light the headline lives in */}
      <Layer depth={16} className="hero-beam" defs={<>
        <linearGradient id="beam" x1="1650" y1="-100" x2="260" y2="800" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#FFE9BC" stopOpacity=".8" /><stop offset=".55" stopColor="#F0CF92" stopOpacity=".38" /><stop offset="1" stopColor="#F0CF92" stopOpacity="0" />
        </linearGradient>
        <pattern id="louver" width="150" height="150" patternUnits="userSpaceOnUse" patternTransform="rotate(-32)">
          <rect width="150" height="150" fill="#000" /><rect width="62" height="150" fill="#fff" />
        </pattern>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="9" /></filter>
        <mask id="beamMask" maskUnits="userSpaceOnUse" x="-300" y="-200" width="2300" height="1300">
          <rect x="-300" y="-200" width="2300" height="1300" fill="url(#louver)" filter="url(#soft)" />
        </mask>
      </>}>
        <polygon points="1300,-200 1900,-200 1000,1000 160,1000" fill="url(#beam)" mask="url(#beamMask)" opacity=".72" />
      </Layer>
    </>
  );
}
