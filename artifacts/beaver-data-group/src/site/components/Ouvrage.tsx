import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

// Signature visual: irregular data streams reach a structure assembled block by block
// and leave it as regular, parallel flows. The SVG rests in its finished state, so it is
// also the static fallback (no JS, reduced motion).

type P3 = [number, number, number];
const U = 43;
const r = (n: number) => Math.round(n * 10) / 10;
const iso = ([x, y, z]: P3): [number, number] => [r(400 + (x - y) * 0.866 * U), r(400 + (x + y) * 0.5 * U - z * U)];
const pts = (...p: P3[]) => p.map((q) => iso(q).join(',')).join(' ');
const line = (...p: P3[]) => 'M' + p.map((q) => iso(q).join(' ')).join('L');

interface Block { x: number; y: number; z: number; w: number; d: number; h: number; kind: 0 | 1 | 2 }
const H = 1.35;
const BLOCKS: Block[] = [];
for (let tier = 0; tier < 3; tier++) {
  for (let step = 0; step < 3 - tier; step++) {
    for (let i = 0; i < 5; i++) {
      if (tier === 2 && i === 4) continue;
      const kind = tier === 2 && i === 1 ? 2 : (i * 2 + tier * 3 + step) % 5 === 0 ? 1 : 0;
      BLOCKS.push({ x: step * 1.3, y: -5 + i * 2, z: tier * H, w: 1.3, d: 2, h: H, kind });
    }
  }
}
BLOCKS.sort((a, b) => a.z - b.z || a.x + a.y - (b.x + b.y));
const FACES = [
  { top: '#1c3d60', left: '#0b1f37', right: '#12304f', line: '#4a6c91' },
  { top: '#4d79ff', left: '#173fb8', right: '#245bff', line: '#9db6ff' },
  { top: '#3fe0d1', left: '#007f75', right: '#00b3a3', line: '#b9fff6' },
];

const INPUTS: { path: P3[]; label?: string }[] = [
  { path: [[-8, -4.4, 0], [-5.5, -4.4, 0], [-5.5, -3.2, 0], [-2.6, -3.2, 0], [-2.6, -4, 0], [0, -4, 0]], label: 'ERP' },
  { path: [[-7.4, -1, 0], [-6, -1, 0], [-6, -2.4, 0], [-3.4, -2.4, 0], [-3.4, -1.6, 0], [0, -1.6, 0]], label: 'MES' },
  { path: [[-6.2, 1.4, 0], [-4.6, 1.4, 0], [-4.6, 0, 0], [-1.8, 0, 0], [-1.8, 0.7, 0], [0, 0.7, 0]], label: 'Capteurs' },
  { path: [[-5.6, 3.2, 0], [-3.4, 3.2, 0], [-3.4, 2.1, 0], [-1.2, 2.1, 0], [-1.2, 2.8, 0], [0, 2.8, 0]], label: 'CRM' },
  { path: [[-4.8, 5.2, 0], [-2.2, 5.2, 0], [-2.2, 4.2, 0], [0, 4.2, 0]], label: 'Documents' },
  { path: [[-6.6, -5.6, 0], [-3.9, -5.6, 0], [-3.9, -4.7, 0], [0, -4.7, 0]] },
];
const OUTPUTS: { y: number; label?: string }[] = [
  { y: -4 }, { y: -2.4, label: 'Piloter' }, { y: -0.8 }, { y: 0.8, label: 'Prévoir' }, { y: 2.4 }, { y: 4, label: 'Décider' },
];

function Cube({ b, i }: { b: Block; i: number }) {
  const { x, y, z, w, d, h } = b;
  const f = FACES[b.kind];
  return (
    <g className="o-block" style={{ animationDelay: `${120 + i * 38}ms` }}>
      <g className="o-lift">
        <polygon points={pts([x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h])} fill={f.top} stroke={f.line} strokeWidth=".8" strokeLinejoin="round" />
        <polygon points={pts([x, y + d, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x, y + d, z])} fill={f.left} stroke={f.line} strokeWidth=".8" strokeLinejoin="round" />
        <polygon points={pts([x + w, y, z + h], [x + w, y + d, z + h], [x + w, y + d, z], [x + w, y, z])} fill={f.right} stroke={f.line} strokeWidth=".8" strokeLinejoin="round" />
        <path d={line([x + w, y, z], [x + w, y + d / 2, z + h], [x + w, y + d, z])} fill="none" stroke={f.line} strokeWidth=".8" opacity=".75" />
      </g>
    </g>
  );
}

function Packet({ d, dur, begin, color }: { d: string; dur: number; begin: number; color: string }) {
  return (
    <rect className="packet" x="-3.5" y="-3.5" width="7" height="7" fill={color} opacity="0">
      <animateMotion path={d} dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
      <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.85;1" dur={`${dur}s`} begin={`${begin}s`} repeatCount="indefinite" />
    </rect>
  );
}

export function Ouvrage({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      svg.pauseAnimations();
      return;
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? svg.unpauseAnimations() : svg.pauseAnimations()));
    io.observe(svg);
    return () => io.disconnect();
  }, []);
  return (
    <svg ref={ref} viewBox="60 90 740 640" className={cn('overflow-visible', className)} role="img" aria-label="Des flux de données issus de l'ERP, du MES, des capteurs, du CRM et des documents traversent une structure et en ressortent ordonnés pour piloter, prévoir et décider.">
      <defs>
        <linearGradient id="o-in" gradientUnits="userSpaceOnUse" x1="60" y1="150" x2="400" y2="400"><stop stopColor="#9db6ff" stopOpacity=".08" /><stop offset=".45" stopColor="#9db6ff" stopOpacity=".8" /></linearGradient>
        <linearGradient id="o-out" gradientUnits="userSpaceOnUse" x1="480" y1="430" x2="860" y2="660"><stop stopColor="#00c9b7" /><stop offset="1" stopColor="#00c9b7" stopOpacity=".05" /></linearGradient>
      </defs>
      <g fill="none" stroke="url(#o-in)" strokeWidth="1.5" strokeLinejoin="round">
        {INPUTS.map((s, i) => <path key={i} className="o-flow" pathLength={1} d={line(...s.path)} style={{ animationDelay: `${i * 90}ms` }} />)}
      </g>
      {INPUTS.map((s, i) => <Packet key={i} d={line(...s.path)} dur={4.2 + (i % 3) * 1.1} begin={1.6 + i * 0.55} color="#9db6ff" />)}
      {INPUTS.map((s) => {
        if (!s.label) return null;
        const [x, y] = iso(s.path[0]);
        return <text key={s.label} className="o-label font-display" x={x + 6} y={y - 9} fill="#b6c6d8" fontSize="15" fontWeight="600">{s.label}</text>;
      })}
      {BLOCKS.map((b, i) => <Cube key={i} b={b} i={i} />)}
      <g fill="none" stroke="url(#o-out)" strokeWidth="2">
        {OUTPUTS.map((o, i) => <path key={o.y} className="o-flow" pathLength={1} d={line([3.9, o.y, 0], [11, o.y, 0])} style={{ animationDelay: `${1500 + i * 70}ms` }} />)}
      </g>
      {OUTPUTS.map((o, i) => <Packet key={o.y} d={line([3.9, o.y, 0], [11, o.y, 0])} dur={3.4} begin={2.6 + i * 0.28} color="#00c9b7" />)}
      {OUTPUTS.map((o) => {
        if (!o.label) return null;
        const [x, y] = iso([7.2, o.y, 0]);
        return <text key={o.label} className="o-label font-display" style={{ animationDelay: '1.9s' }} x={x + 10} y={y - 9} fill="#f4f7fa" fontSize="16" fontWeight="600">{o.label}</text>;
      })}
    </svg>
  );
}

/** The same structure, raised one layer per step of the method. */
export function StepStructure({ step, className }: { step: number; className?: string }) {
  const layer = (n: number) => ({ opacity: step >= n ? 1 : 0.1, transform: step >= n ? 'none' : `translateY(${-24}px)`, transition: 'opacity .6s, transform .7s var(--ease-ouvrage)' });
  const S = 3;
  const plate = (z: number, h: number, kind: number, inset = 0) => {
    const f = FACES[kind];
    const a = -S + inset;
    const b = S - inset;
    return (
      <>
        <polygon points={pts([a, a, z + h], [b, a, z + h], [b, b, z + h], [a, b, z + h])} fill={f.top} stroke={f.line} />
        <polygon points={pts([a, b, z + h], [b, b, z + h], [b, b, z], [a, b, z])} fill={f.left} stroke={f.line} />
        <polygon points={pts([b, a, z + h], [b, b, z + h], [b, b, z], [b, a, z])} fill={f.right} stroke={f.line} />
      </>
    );
  };
  const grid = [-3, -2, -1, 0, 1, 2, 3];
  return (
    <svg viewBox="150 130 500 460" className={className} aria-hidden strokeLinejoin="round">
      <g stroke="#245bff" strokeWidth="1.2" fill="none">
        <polygon points={pts([-4, -4, 0], [4, -4, 0], [4, 4, 0], [-4, 4, 0])} fill="#e6edff" />
        {grid.map((g) => <path key={g} d={line([g, -4, 0], [g, 4, 0]) + line([-4, g, 0], [4, g, 0])} opacity=".35" />)}
        <polygon points={pts([-3, -3, 0], [3, -3, 0], [3, 3, 0], [-3, 3, 0])} strokeWidth="2.4" strokeDasharray="8 6" />
      </g>
      <g style={layer(2)}>
        {plate(0, 0.7, 0)}
        <path d={line([3, -3, 0], [3, -2, 0.7], [3, -1, 0], [3, 0, 0.7], [3, 1, 0], [3, 2, 0.7], [3, 3, 0]) + line([-3, 3, 0], [-2, 3, 0.7], [-1, 3, 0], [0, 3, 0.7], [1, 3, 0], [2, 3, 0.7], [3, 3, 0])} fill="none" stroke="#4a6c91" />
      </g>
      <g style={layer(3)}>
        {plate(1.35, 0.7, 1, 0.45)}
        <path d={line([-2, -1, 2.05], [2, -1, 2.05]) + line([-2, 1, 2.05], [2, 1, 2.05]) + line([0, -2, 2.05], [0, 2, 2.05])} fill="none" stroke="#e6edff" strokeWidth="1.5" />
        {([[-2, -1], [2, -1], [-2, 1], [2, 1], [0, 0]] as const).map(([x, y]) => { const [cx, cy] = iso([x, y, 2.05]); return <ellipse key={`${x}${y}`} cx={cx} cy={cy} rx="7" ry="4" fill="#fdfeff" stroke="none" />; })}
      </g>
      <g style={layer(4)}>
        {plate(2.7, 0.55, 2, 1.1)}
        <path d={line([0, 0, 3.25], [0, 0, 4.4])} stroke="#00756b" strokeWidth="2" />
        <polygon points={pts([0, 0, 4.4], [0, 0, 3.8], [1.3, 0, 3.8], [1.3, 0, 4.4])} fill="#071526" />
      </g>
    </svg>
  );
}
