import { M_PER_UNIT, graph } from "@/content/nitrkl-map";
import { events, places, start } from "@/content/events";

type Pt = number[];
const P = (i: number): Pt => [graph.pts[2 * i], graph.pts[2 * i + 1]];
const N = graph.pts.length / 2;
const dist = (p: Pt, q: Pt) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const adj: [number, number][][] = Array.from({ length: N }, () => []);
for (let i = 0; i < graph.edges.length; i += 2) { const a = graph.edges[i], b = graph.edges[i + 1], w = dist(P(a), P(b)); adj[a].push([b, w]); adj[b].push([a, w]); }
const nearest = (p: Pt) => { let best = 0, bd = Infinity; for (let i = 0; i < N; i++) { const d = dist(P(i), p); if (d < bd) { bd = d; best = i; } } return best; };
export const home = places[start];

// GPS: shortest path over the real campus road graph (Dijkstra) from "You are here" to the road nearest the blip.
export function route(x: number, y: number): { pts: Pt[]; m: number } | null {
  const from = nearest(home), to = nearest([x, y]), d = new Float64Array(N).fill(Infinity), prev = new Int32Array(N).fill(-1), done = new Uint8Array(N);
  d[from] = 0;
  for (;;) {
    let u = -1;
    for (let i = 0; i < N; i++) if (!done[i] && d[i] < Infinity && (u < 0 || d[i] < d[u])) u = i;
    if (u < 0 || u === to) break;
    done[u] = 1;
    for (const [v, w] of adj[u]) if (d[u] + w < d[v]) { d[v] = d[u] + w; prev[v] = u; }
  }
  if (d[to] === Infinity) return null;
  const chain: Pt[] = [];
  for (let n = to; n >= 0; n = prev[n]) chain.unshift(P(n));
  const pts = [home, ...chain, [x, y]];
  return { pts, m: pts.slice(1).reduce((s, p, i) => s + dist(pts[i], p), 0) * M_PER_UNIT };
}
if (process.env.NODE_ENV !== "production") for (const e of events) console.assert(route(e.x, e.y), `event map: no road route to ${e.id} (${e.at})`);
