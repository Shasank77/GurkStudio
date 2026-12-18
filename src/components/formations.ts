// Shapes the hero blocks can build. Every shape uses the same set of blocks,
// which is the whole idea of Gurk Studio: the same pieces, rebuilt into what
// each business needs.

export type Formation = {
  pos: Float32Array; // x, y, z per block
  col: Float32Array; // r, g, b per block
  scale: Float32Array; // per block
};

const STEP = 0.3;

// Brand colours, linear-ish RGB 0..1
const hex = (h: string) => {
  const n = parseInt(h.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
};
const PURPLES = ['#7a4fe0', '#8d66ea', '#6a3fd0', '#a68bf5', '#5a34b8'].map(hex);
const INK = hex('#2a2140');
const LILAC = hex('#cbbdf7');
const SUN = hex('#ffc845');

// Small seeded random, so every visit looks the same
function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

type Pt = { x: number; y: number; z: number; c: number[] };

// Turn a pixel map into blocks. '#' = purple, '*' = sunshine accent,
// 'o' = ink, '-' = lilac.
function fromMap(map: string[], depth: number, rand: () => number): Pt[] {
  const pts: Pt[] = [];
  const h = map.length;
  map.forEach((row, r) => {
    [...row].forEach((ch, c) => {
      if (ch === '.' || ch === ' ') return;
      for (let d = 0; d < depth; d++) {
        let col = PURPLES[Math.floor(rand() * PURPLES.length)];
        if (ch === '*') col = SUN;
        if (ch === 'o') col = INK;
        if (ch === '-') col = LILAC;
        pts.push({ x: c * STEP, y: (h - 1 - r) * STEP, z: -d * STEP, c: col });
      }
    });
  });
  return pts;
}

function centre(pts: Pt[]) {
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity, minZ = Infinity, maxZ = -Infinity;
  for (const p of pts) {
    minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
    minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
    minZ = Math.min(minZ, p.z); maxZ = Math.max(maxZ, p.z);
  }
  const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2, cz = (minZ + maxZ) / 2;
  for (const p of pts) { p.x -= cx; p.y -= cy; p.z -= cz; }
  return pts;
}

// Fill the rest of the blocks as small floating pieces around the shape
function pack(core: Pt[], n: number, seed: number, spread = 1): Formation {
  const rand = rng(seed);
  const pos = new Float32Array(n * 3);
  const col = new Float32Array(n * 3);
  const scale = new Float32Array(n);
  // shuffle so blocks travel to new places each time
  const order = [...Array(n).keys()];
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  for (let k = 0; k < n; k++) {
    const i = order[k];
    if (k < core.length) {
      const p = core[k];
      pos.set([p.x, p.y, p.z], i * 3);
      col.set(p.c, i * 3);
      scale[i] = 1;
    } else {
      // a loose shell of small pieces
      const u = rand() * 2 - 1;
      const t = rand() * Math.PI * 2;
      const r = (3 + rand() * 2.4) * spread;
      const s = Math.sqrt(1 - u * u);
      pos.set([Math.cos(t) * s * r, u * r * 0.75, Math.sin(t) * s * r - 1], i * 3);
      col.set(rand() > 0.85 ? SUN : PURPLES[Math.floor(rand() * PURPLES.length)], i * 3);
      scale[i] = 0.22 + rand() * 0.22;
    }
  }
  return { pos, col, scale };
}

const MAPS = {
  // the Gurk "G"
  g: [
    '..#####..',
    '.##...##.',
    '##.....*#',
    '##.......',
    '##..**###',
    '##.....##',
    '##.....##',
    '.##...##.',
    '..#####..',
  ],
  // a browser window: top bar, a hero block and some content
  site: [
    '*-*-*oooooooooooo',
    '#...............#',
    '#.--------......#',
    '#.--------..###.#',
    '#.--------..###.#',
    '#...........###.#',
    '#.****..........#',
    '#...............#',
    '#.##.##.##.##.#.#',
    '#...............#',
    '#################',
  ],
  // a phone with an app on it
  phone: [
    '.#######.',
    '#...o...#',
    '#.-----.#',
    '#.-***-.#',
    '#.-----.#',
    '#.......#',
    '#.##.##.#',
    '#.##.##.#',
    '#.......#',
    '#.-----.#',
    '#.......#',
    '#...*...#',
    '.#######.',
  ],
  // looking after it: a heart
  heart: [
    '.##...##.',
    '####.####',
    '###*#####',
    '#########',
    '.#######.',
    '..#####..',
    '...###...',
    '....#....',
  ],
};

function chart(rand: () => number): Pt[] {
  const heights = [3, 5, 4, 7, 6, 10];
  const pts: Pt[] = [];
  heights.forEach((h, b) => {
    for (let y = 0; y < h; y++)
      for (let d = 0; d < 2; d++)
        for (let w = 0; w < 2; w++) {
          const last = b === heights.length - 1;
          pts.push({
            x: (b * 2.6 + w) * STEP,
            y: y * STEP,
            z: -d * STEP,
            c: last ? SUN : PURPLES[Math.floor(rand() * PURPLES.length)],
          });
        }
  });
  // a base line
  for (let x = -1; x < heights.length * 2.6 + 1; x++)
    pts.push({ x: x * STEP, y: -STEP * 1.2, z: STEP, c: INK });
  return pts;
}

// Many factors, and the few that matter: a sphere with 26 lit blocks
function sphere(n: number): Pt[] {
  const pts: Pt[] = [];
  const count = Math.min(n, 150);
  const golden = Math.PI * (3 - Math.sqrt(5));
  const lit = new Set<number>();
  const r = rng(26);
  while (lit.size < 26) lit.add(Math.floor(r() * count));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const rad = Math.sqrt(1 - y * y);
    const t = golden * i;
    const R = 2.1;
    pts.push({
      x: Math.cos(t) * rad * R,
      y: y * R,
      z: Math.sin(t) * rad * R,
      c: lit.has(i) ? SUN : i % 3 ? LILAC : PURPLES[i % PURPLES.length],
    });
  }
  return pts;
}

// A hollow cube: many skills, one solid whole
function cube(rand: () => number): Pt[] {
  const pts: Pt[] = [];
  const n = 6;
  for (let x = 0; x < n; x++)
    for (let y = 0; y < n; y++)
      for (let z = 0; z < n; z++) {
        const edge = [x, y, z].filter((v) => v === 0 || v === n - 1).length;
        if (edge === 0) continue;
        pts.push({
          x: x * STEP * 1.15, y: y * STEP * 1.15, z: -z * STEP * 1.15,
          c: edge === 3 ? SUN : edge === 2 ? INK : PURPLES[Math.floor(rand() * PURPLES.length)],
        });
      }
  return pts;
}

// A ring of blocks, like a carousel of projects
function ring(): Pt[] {
  const pts: Pt[] = [];
  const count = 96;
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2;
    const layer = i % 3;
    const R = 2.3 + layer * 0.32;
    pts.push({ x: Math.cos(a) * R, y: (layer - 1) * 0.3 + Math.sin(a * 3) * 0.25, z: Math.sin(a) * R, c: i % 12 === 0 ? SUN : layer === 1 ? LILAC : PURPLES[i % PURPLES.length] });
  }
  return pts;
}

// A flat field of blocks that rolls like the river (the motion is added live)
function field(): Pt[] {
  const pts: Pt[] = [];
  const n = 13;
  for (let x = 0; x < n; x++)
    for (let z = 0; z < n; z++)
      pts.push({ x: x * STEP * 1.05, y: 0, z: -z * STEP * 1.05, c: (x + z) % 9 === 0 ? SUN : (x * z) % 4 === 0 ? LILAC : PURPLES[(x + z) % PURPLES.length] });
  return pts;
}

export const NAMES = ['g', 'site', 'chart', 'phone', 'heart', 'sphere', 'scatter', 'cube', 'ring', 'field'] as const;
export const WAVE = 9;
export const SPIN = [5, 8];

export function buildFormations(n: number): Formation[] {
  const r = rng(7);
  return [
    pack(centre(fromMap(MAPS.g, 2, r)), n, 1),
    pack(centre(fromMap(MAPS.site, 1, r)), n, 2),
    pack(centre(chart(r)), n, 3),
    pack(centre(fromMap(MAPS.phone, 1, r)), n, 4),
    pack(centre(fromMap(MAPS.heart, 2, r)), n, 5),
    pack(sphere(n), n, 6),
    pack([], n, 8, 1.15),
    pack(centre(cube(r)), n, 9),
    pack(ring(), n, 10),
    pack(centre(field()), n, 11, 1.2),
  ];
}

export const G_MAP = MAPS.g;
