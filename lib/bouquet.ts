// The tulip bouquet, described as coloured cubes. Used by the 3D scene and by
// the flat SVG shown when the phone has no WebGL.
export type Voxel = { x: number; y: number; z: number; color: string; bloom: number };

type Shade = { main: string; light: string; dark: string };

const maroon: Shade = { main: "#8c2438", light: "#b23a50", dark: "#66172a" };
const rose: Shade = { main: "#cf6f7d", light: "#e5939c", dark: "#a94d5e" };
const blush: Shade = { main: "#efb4b6", light: "#f9d3d1", dark: "#d68b93" };
const stem = "#4f7a45";
const leaf = "#5f8f50";
const leafDark = "#47703f";
const ribbon = "#7a1f2e";
const ribbonLight = "#a8374b";

// Front outline of one bloom for x = -4..4: three pointed petals, rounded cup.
const TOP = [9, 11, 10, 10, 12, 10, 10, 11, 9];
const BACK_TOP = 9; // the back wall stays low so the notches between petals show
const BOTTOM = [4, 2, 1, 0, 0, 0, 1, 2, 4];

const HEADS: { x: number; y: number; z: number; shade: Shade }[] = [
  { x: 0, y: 24, z: -3, shade: maroon },
  { x: -11, y: 19, z: -1, shade: blush },
  { x: 11, y: 19, z: -1, shade: rose },
  { x: -5, y: 10, z: 3, shade: rose },
  { x: 6, y: 9, z: 3, shade: maroon },
];

export const TIE_Y = -3;

export function buildBouquet(): Voxel[] {
  const cells = new Map<string, Voxel>();
  const put = (x: number, y: number, z: number, color: string, bloom = -1) => {
    const v = { x: Math.round(x), y: Math.round(y), z: Math.round(z), color, bloom };
    cells.set(`${v.x},${v.y},${v.z}`, v);
  };
  const line = (from: number[], to: number[], color: string) => {
    const steps = Math.ceil(Math.max(...from.map((f, i) => Math.abs(to[i] - f)))) * 2 || 1;
    for (let s = 0; s <= steps; s++) {
      const t = s / steps;
      put(from[0] + (to[0] - from[0]) * t, from[1] + (to[1] - from[1]) * t, from[2] + (to[2] - from[2]) * t, color);
    }
  };

  // stems, gathered at the ribbon and fanning out below it
  HEADS.forEach((h) => {
    line([h.x, h.y, h.z], [h.x * 0.08, TIE_Y, h.z * 0.2], stem);
    line([h.x * 0.08, TIE_Y, h.z * 0.2], [-h.x * 0.35, -15, h.z * 0.5], stem);
  });

  // long pointed leaves
  const leaves = [
    { tip: [-15, 14, 1], color: leaf },
    { tip: [15, 13, 1], color: leafDark },
    { tip: [-10, 8, 5], color: leafDark },
    { tip: [11, 6, 5], color: leaf },
  ];
  leaves.forEach(({ tip, color }) => {
    for (let s = 0; s <= 40; s++) {
      const t = s / 40;
      const x = tip[0] * Math.pow(t, 1.5);
      const y = TIE_Y + (tip[1] - TIE_Y) * t;
      const z = tip[2] * t;
      const half = Math.round(Math.sin(Math.PI * Math.min(t * 0.92 + 0.04, 1)) * 1.6);
      for (let w = -half; w <= half; w++) put(x + w, y, z, w === 0 ? leafDark : color);
    }
  });

  // blooms: a hollow cup with an open, petal-shaped rim
  HEADS.forEach((head, bloom) => {
    const inside = (x: number, z: number) => (x / 4.4) ** 2 + (z / 3.3) ** 2 <= 1;
    for (let x = -4; x <= 4; x++) {
      for (let z = -3; z <= 3; z++) {
        if (!inside(x, z)) continue;
        const edge = !inside(x - 1, z) || !inside(x + 1, z) || !inside(x, z - 1) || !inside(x, z + 1);
        for (let y = BOTTOM[x + 4]; y <= (z < 0 ? Math.min(TOP[x + 4], BACK_TOP) : TOP[x + 4]); y++) {
          if (!edge && y > BOTTOM[x + 4] + 1) continue;
          const crease = Math.abs(x) === 2 && z !== 0 && y > 2;
          const centre = Math.abs(x) <= 1 && y > 2;
          const color = crease || y <= 1 ? head.shade.dark : centre ? head.shade.light : head.shade.main;
          put(head.x + x, head.y + y, head.z + z, color, bloom);
        }
      }
    }
  });

  // ribbon band, bow and tails
  for (let x = -3; x <= 3; x++) {
    for (let z = -2; z <= 2; z++) {
      if (Math.abs(x) < 3 && Math.abs(z) < 2) continue;
      for (let y = TIE_Y - 1; y <= TIE_Y + 1; y++) put(x, y, z, ribbon);
    }
  }
  [-1, 1].forEach((side) => {
    const loop = [[1, 0], [2, 1], [3, 2], [4, 2], [5, 2], [6, 1], [6, 0], [6, -1], [5, -2], [4, -2], [3, -1], [2, -1]];
    loop.forEach(([x, y]) => put(side * x, TIE_Y + y, 4, ribbonLight));
    line([side, TIE_Y - 1, 4], [side * 4, TIE_Y - 9, 5], ribbon);
    line([side * 2, TIE_Y - 1, 4], [side * 5, TIE_Y - 9, 5], ribbon);
  });
  for (let x = -1; x <= 1; x++) for (let y = -1; y <= 1; y++) put(x, TIE_Y + y, 4, ribbon);

  return [...cells.values()];
}
