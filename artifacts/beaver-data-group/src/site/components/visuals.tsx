import { useEffect, useRef, useState } from 'react';
import type { KeyFigure } from '@workspace/api-client-react';
import { cn } from '@/lib/utils';

// ---------------------------------------------------------------- Map
type LL = [number, number];
const FRANCE: LL[] = [[2.5, 51.1], [4.2, 49.95], [4.85, 50.15], [5.8, 49.55], [8.2, 48.97], [7.6, 47.6], [7, 47.3], [6.1, 46.4], [7, 45.9], [6.65, 45.1], [7, 44.2], [7.5, 43.8], [6.6, 43.15], [5.4, 43.3], [3.9, 43.5], [3.1, 43.1], [3.1, 42.45], [1.7, 42.5], [0.7, 42.8], [-0.7, 42.9], [-1.75, 43.35], [-1.3, 44.5], [-1.1, 45.5], [-1.3, 46.1], [-2.1, 46.9], [-2.6, 47.4], [-4.3, 47.85], [-4.7, 48.4], [-3.1, 48.85], [-1.6, 48.65], [-1.9, 49.7], [-1.2, 49.4], [0.1, 49.45], [1.5, 50.1], [1.6, 50.9]];
const CORSICA: LL[] = [[9.4, 43], [9.55, 42.2], [9.2, 41.4], [8.6, 41.9], [8.6, 42.5]];
const IBERIA: LL[] = [[-1.75, 43.35], [-4, 43.45], [-8, 43.75], [-9.2, 43.1], [-8.8, 41.9], [-8.7, 40.9], [-9.45, 38.75], [-8.8, 38.4], [-8.9, 37], [-7.4, 37.2], [-6.4, 36.8], [-5.6, 36], [-4.4, 36.7], [-2.2, 36.75], [-0.7, 37.6], [0.2, 38.75], [-0.3, 39.5], [0.8, 40.8], [3.2, 41.9], [3.15, 42.45], [1.7, 42.5], [0.7, 42.8], [-0.7, 42.9]];
// The drawing fades out southwards: it is a schematic, not a border reference.
const MOROCCO: LL[] = [[-5.9, 35.8], [-5.3, 35.9], [-4.3, 35.2], [-3, 35.3], [-2.2, 35.1], [-1.75, 34.5], [-1.7, 33.3], [-1.2, 32.3], [-2.9, 32], [-3.8, 30.9], [-5.5, 29.8], [-7.2, 29.3], [-8.67, 28.7], [-8.67, 26], [-14.4, 26], [-13, 27.8], [-11.5, 28.3], [-10.2, 29.3], [-9.7, 30.3], [-9.8, 31.4], [-9, 32.6], [-7.6, 33.6], [-6.8, 34.1], [-6.2, 35]];
const K = 25;
const px = (lon: number) => (lon + 14) * K * 0.766;
const py = (lat: number) => (52 - lat) * K;
const inside = (x: number, y: number, poly: LL[]) => {
  let hit = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = [px(poly[i][0]), py(poly[i][1])];
    const [xj, yj] = [px(poly[j][0]), py(poly[j][1])];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) hit = !hit;
  }
  return hit;
};
const fill = (polys: LL[][]) => {
  let d = '';
  for (let row = 0; row < 82; row++) {
    for (let col = 0; col < 60; col++) {
      const x = col * 8 + (row % 2) * 4;
      const y = row * 7.6;
      if (polys.some((p) => inside(x, y, p))) d += `M${x} ${Math.round(y * 10) / 10}h.01`;
    }
  }
  return d;
};
const D_FR = fill([FRANCE, CORSICA]);
const D_IB = fill([IBERIA]);
const D_MA = fill([MOROCCO]);

export function FranceMarocMap({ className }: { className?: string }) {
  const [focus, setFocus] = useState<'fr' | 'ma' | null>(null);
  const arc = `M${px(2.2)} ${py(46.8)}C${px(9)} ${py(41)} ${px(3)} ${py(34)} ${px(-6.4)} ${py(32.4)}`;
  const tone = (k: 'fr' | 'ma') => ({ opacity: focus && focus !== k ? 0.35 : 1, transition: 'opacity .3s' });
  return (
    <figure className={className}>
      <svg viewBox="0 0 470 640" className="mx-auto w-full max-w-[34rem]" role="img" aria-label="Carte schématique reliant la France et le Maroc">
        <defs>
          <linearGradient id="map-fade" x1="0" y1="0" x2="0" y2="1"><stop offset=".83" stopColor="#fff" /><stop offset=".97" stopColor="#fff" stopOpacity="0" /></linearGradient>
          <mask id="map-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="470" height="640"><rect width="470" height="640" fill="url(#map-fade)" /></mask>
        </defs>
        <g fill="none" strokeLinecap="round" mask="url(#map-mask)">
          <path d={D_IB} stroke="#4f6073" strokeWidth="2" opacity=".7" />
          <path d={D_FR} stroke="#7d9dff" strokeWidth="5" style={tone('fr')} />
          <path d={D_MA} stroke="#00c9b7" strokeWidth="5" style={tone('ma')} />
        </g>
        <path d={arc} fill="none" stroke="#f4f7fa" strokeWidth="1.6" />
        {[0, 1.6, 3.2].map((b, i) => <rect key={b} className="packet" x="-4" y="-4" width="8" height="8" fill="#f4f7fa"><animateMotion path={arc} dur="4.8s" begin={`${b}s`} repeatCount="indefinite" keyPoints={i % 2 ? '1;0' : '0;1'} keyTimes="0;1" calcMode="linear" /></rect>)}
        {([[2.2, 46.8, '#245bff'], [-6.4, 32.4, '#00756b']] as const).map(([lon, lat, c]) => <rect key={lon} x={px(lon) - 9} y={py(lat) - 9} width="18" height="18" transform={`rotate(45 ${px(lon)} ${py(lat)})`} fill={c} stroke="#f4f7fa" strokeWidth="2.5" />)}
      </svg>
      <figcaption className="mt-6 grid grid-cols-2 gap-6 text-sm leading-relaxed">
        {([['fr', 'France', 'Conseil stratégique, architecture senior, proximité avec vos équipes'], ['ma', 'Maroc', 'Ingénierie, développement et accompagnement opérationnel']] as const).map(([k, name, text]) => (
          <div key={k} onMouseEnter={() => setFocus(k)} onMouseLeave={() => setFocus(null)} className={cn('border-t-[3px] pt-3', k === 'fr' ? 'border-[#7d9dff]' : 'border-teal')}>
            <p className="font-display text-lg font-semibold">{name}</p><p className="mt-1 opacity-80">{text}</p>
          </div>
        ))}
      </figcaption>
    </figure>
  );
}

// ---------------------------------------------------------------- Knowledge graph
interface GNode { id: string; x: number; y: number; r: number; kind: 'agent' | 'data' | 'human'; text: string; dx?: number; dy?: number }
const G: GNode[] = [
  { id: 'Orchestrateur', x: 300, y: 235, r: 30, kind: 'agent', text: "Répartit les tâches entre agents, consolide leurs réponses et s'arrête quand une règle l'exige." },
  { id: 'Agent qualité', x: 130, y: 145, r: 19, kind: 'agent', text: 'Rapproche une non-conformité des paramètres de procédé et des cas déjà traités.' },
  { id: 'Agent achats', x: 455, y: 125, r: 19, kind: 'agent', text: "Compare des offres fournisseurs et prépare une commande conforme à la politique d'achat." },
  { id: 'Agent maintenance', x: 120, y: 345, r: 19, kind: 'agent', text: "Croise vibrations, historique d'interventions et pièces disponibles pour proposer un ordre de travail." },
  { id: 'Ontologie métier', x: 300, y: 65, r: 15, kind: 'data', text: "Définit ce qu'est un lot, un équipement, un fournisseur, et comment ils sont liés." },
  { id: 'Knowledge Graph', x: 300, y: 405, r: 15, kind: 'data', text: "Relie les objets réels de l'entreprise pour que chaque réponse s'appuie sur des faits vérifiables." },
  { id: 'Moteur de règles', x: 490, y: 290, r: 15, kind: 'data', text: 'Contrôle chaque proposition de façon déterministe : seuils, habilitations, obligations.' },
  { id: 'Validation humaine', x: 440, y: 425, r: 21, kind: 'human', text: 'La personne habilitée examine les preuves, valide ou refuse. Sa décision est tracée.' },
];
const E: [number, number][] = [[0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [1, 4], [2, 4], [1, 5], [3, 5], [2, 6], [6, 7], [0, 7], [1, 3]];
const KIND = { agent: '#245bff', data: '#17334f', human: '#00c9b7' };

export function AgentGraph({ className }: { className?: string }) {
  const [on, setOn] = useState(0);
  const linked = (i: number) => i === on || E.some(([a, b]) => (a === on && b === i) || (b === on && a === i));
  return (
    <div className={className}>
      <svg viewBox="20 20 560 460" className="w-full" role="group" aria-label="Réseau d'agents, de connaissances et de contrôles">
        {E.map(([a, b], i) => {
          const hot = a === on || b === on;
          return <line key={i} x1={G[a].x} y1={G[a].y} x2={G[b].x} y2={G[b].y} stroke={hot ? '#9db6ff' : '#2a4a6c'} strokeWidth={hot ? 2.2 : 1.2} style={{ transition: 'stroke .3s' }} />;
        })}
        {G.map((n, i) => (
          <g key={n.id} role="button" tabIndex={0} aria-pressed={on === i} aria-label={n.id} onClick={() => setOn(i)} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setOn(i); } }} data-testid={`button-graph-${i}`}
            style={{ opacity: linked(i) ? 1 : 0.45, transition: 'opacity .3s', cursor: 'pointer' }}>
            <circle cx={n.x} cy={n.y} r={n.r + 14} fill="#0c2038" fillOpacity="0" />
            <rect x={n.x - n.r} y={n.y - n.r} width={n.r * 2} height={n.r * 2} transform={`rotate(45 ${n.x} ${n.y})`} fill={KIND[n.kind]} stroke={i === on ? '#f4f7fa' : '#9db6ff'} strokeWidth={i === on ? 2.5 : 1} />
            <text className="font-display" x={n.x} y={n.y + n.r * 1.42 + 19} textAnchor="middle" fill="#f4f7fa" stroke="#071526" strokeWidth="5" paintOrder="stroke" fontSize="16" fontWeight="600">{n.id}</text>
          </g>
        ))}
      </svg>
      <p aria-live="polite" className="mt-4 min-h-20 border-l-[3px] border-teal pl-5 leading-relaxed text-frost"><strong className="font-semibold text-mist">{G[on].id}.</strong> {G[on].text}</p>
    </div>
  );
}

// ---------------------------------------------------------------- Counters
const format = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, '\u202f');

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches || el.getBoundingClientRect().top < window.innerHeight) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / 1100);
        el.textContent = format(value * (1 - (1 - t) ** 3));
        if (t < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); el.textContent = format(value); };
  }, [value]);
  return <span ref={ref} aria-hidden>{format(value)}</span>;
}

export function KeyFigures({ figures, dark }: { figures: KeyFigure[]; dark?: boolean }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-12 md:grid-cols-6 md:gap-x-10">
      {figures.map((f, i) => (
        <div key={f.label} className={cn('flex flex-col border-t-2 pt-5', dark ? 'border-frost/40' : 'border-navy', i < 2 ? 'col-span-2 md:col-span-3' : 'col-span-1 md:col-span-3 lg:col-span-2')}>
          <dt className={cn('order-2 mt-3 max-w-[26ch] leading-snug', dark ? 'text-frost' : 'text-steel')}>{f.label}</dt>
          <dd className={cn('order-1 font-display font-semibold leading-none tracking-[-0.045em]', i < 2 ? 'text-[clamp(3.6rem,9vw,8rem)]' : 'text-[clamp(2.4rem,5.4vw,4.4rem)]')}>
            <span className="sr-only">{f.prefix}{format(f.value)}{f.suffix}</span>
            {f.prefix && <span aria-hidden className="mr-2 align-baseline text-[0.28em] font-medium tracking-normal">{f.prefix.trim()}</span>}
            <Counter value={f.value} />
            {f.suffix && <span aria-hidden className="ml-1 text-[0.5em]">{f.suffix}</span>}
          </dd>
        </div>
      ))}
    </dl>
  );
}
