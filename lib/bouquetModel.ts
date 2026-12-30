// The bouquet itself: tulips, stems, leaves, paper and bow, built from code.
import {
  BufferGeometry,
  CatmullRomCurve3,
  Color,
  DoubleSide,
  Float32BufferAttribute,
  Group,
  IcosahedronGeometry,
  Mesh,
  MeshStandardMaterial,
  Quaternion,
  SphereGeometry,
  TubeGeometry,
  Vector3,
} from "three";

export const TIE = new Vector3(0, -2.1, 0);
const UP = new Vector3(0, 1, 0);

/** Builds a smooth sheet from a function of u and v (both 0 to 1). */
function sheet(nu: number, nv: number, at: (u: number, v: number) => [number, number, number]) {
  const pos: number[] = [];
  const index: number[] = [];
  for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) pos.push(...at(i / nu, j / nv));
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) {
      const a = j * (nu + 1) + i;
      index.push(a, a + 1, a + nu + 1, a + 1, a + nu + 2, a + nu + 1);
    }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setIndex(index);
  g.computeVertexNormals();
  return g;
}

// ---- one tulip head: three inner and three outer petals ----

const NU = 12;
const NV = 16;

function petal(k: number, open: number) {
  const outer = k % 2 === 0;
  const middle = (k / 6) * Math.PI * 2;
  return sheet(NU, NV, (uu, v) => {
    const u = uu * 2 - 1;
    const spread = (outer ? 0.98 : 0.86) * Math.sin(Math.PI * Math.pow(0.09 + 0.91 * v, 0.92)) ** 0.62;
    const cup = 0.6 * Math.sin(Math.PI * (0.07 + 0.66 * v));
    const flare = open * (0.62 * v ** 2.1 + 0.1 * v);
    const r = (outer ? 1 : 0.88) * (cup + flare) * (1 - 0.13 * u * u);
    const a = middle + u * spread;
    const y = 1.32 * v - open * 0.3 * v ** 3 + (outer ? 0 : 0.05 * v);
    return [Math.sin(a) * r, y, Math.cos(a) * r];
  });
}

function head(open: number) {
  const pos: number[] = [];
  const nor: number[] = [];
  const col: number[] = [];
  const index: number[] = [];
  for (let k = 0; k < 6; k++) {
    const g = petal(k, open);
    const base = pos.length / 3;
    pos.push(...(g.attributes.position.array as Float32Array));
    nor.push(...(g.attributes.normal.array as Float32Array));
    for (const i of g.index!.array) index.push(base + i);
    // darker at the foot and in the crease, lighter along the rim
    for (let j = 0; j <= NV; j++)
      for (let i = 0; i <= NU; i++) {
        const u = Math.abs((i / NU) * 2 - 1);
        const v = j / NV;
        const s = 0.3 + 0.62 * v + 0.55 * u ** 4 - 0.2 * Math.exp(-((u / 0.12) ** 2)) - (k % 2 ? 0.26 : 0);
        col.push(s, s, s);
      }
    g.dispose();
  }
  return { pos, nor, col, index };
}

function headGeometry() {
  const shut = head(0);
  const wide = head(1);
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(shut.pos, 3));
  g.setAttribute("normal", new Float32BufferAttribute(shut.nor, 3));
  g.setAttribute("color", new Float32BufferAttribute(shut.col, 3));
  g.setIndex(shut.index);
  g.morphAttributes.position = [new Float32BufferAttribute(wide.pos, 3)];
  g.morphAttributes.normal = [new Float32BufferAttribute(wide.nor, 3)];
  return g;
}

const petals = ["#c4183a", "#f08a9f", "#ffd3cf", "#8f1230", "#ffa883", "#fff1df", "#e24a68"];

// [side, height, towards the viewer, colour]
const heads: [number, number, number, number][] = [
  [0, 2.75, -0.9, 0], [-0.98, 2.55, -0.8, 5], [1, 2.6, -0.75, 4],
  [-1.72, 1.85, -0.45, 6], [1.76, 1.9, -0.4, 1],
  [-0.56, 1.85, 0.2, 1], [0.56, 1.95, 0.25, 2],
  [-1.3, 1.05, 0.5, 2], [1.36, 1.1, 0.55, 0],
  [-2.02, 0.85, -0.1, 0], [2.06, 0.9, -0.05, 5],
  [0.03, 1.02, 1.05, 3], [-0.76, 0.16, 1.15, 4], [0.8, 0.2, 1.2, 6],
];

export type Tulip = {
  group: Group;
  bloom: Mesh;
  stem: Mesh;
  phase: number;
  delay: number;
  x: number;
  /** extra opening after a tap, fades out */
  joy: number;
};

export function buildModel() {
  const root = new Group();
  const trash: { dispose(): void }[] = [];
  const own = <T extends { dispose(): void }>(x: T) => (trash.push(x), x);
  const paint = (color: string, extra = {}) =>
    own(new MeshStandardMaterial({ color, roughness: 0.62, side: DoubleSide, ...extra }));

  const green = paint("#4f8a41");
  const greens = [paint("#3f7a3a"), paint("#629a4c")];
  const headGeo = own(headGeometry());
  const petalPaint = petals.map((c) => paint(c, { vertexColors: true, roughness: 0.5 }));

  const tulips: Tulip[] = heads.map(([side, y, z, c], i) => {
    const x = side * 0.9;
    const group = new Group();
    group.position.copy(TIE);
    const end = new Vector3(x, y - 0.35, z).sub(TIE);
    const bend = new Vector3(end.x * 0.36, end.y * 0.55, end.z * 0.5);
    const curve = new CatmullRomCurve3([new Vector3(x * 0.05, 0, z * 0.08), bend, end]);
    const stem = new Mesh(own(new TubeGeometry(curve, 14, 0.065, 6)), green);
    const bloom = new Mesh(headGeo, petalPaint[c]);
    bloom.position.copy(end);
    // heads lean out from the middle and a little towards the viewer
    const lean = new Vector3(x * 0.34, 1, z * 0.3 + 0.42).normalize();
    bloom.quaternion.copy(new Quaternion().setFromUnitVectors(UP, lean));
    bloom.rotateY(i * 1.7);
    bloom.morphTargetInfluences = [0];
    group.add(stem, bloom);
    root.add(group);
    return { group, bloom, stem, phase: i * 1.3, delay: 0.15 + ((i * 5) % heads.length) * 0.09, x, joy: 0 };
  });

  // leaves around the outside
  const extras = new Group();
  extras.position.copy(TIE);
  root.add(extras);
  [[-2.25, 2.35, 0.75], [2.35, 2.3, 0.7], [-1.2, 1.95, 1.45], [1.15, 1.9, 1.5], [-1.75, 4.1, -0.7], [1.85, 4.15, -0.75], [0.1, 1.75, 1.5]].forEach(([x, y, z], i) => {
    const leaf = own(
      sheet(4, 14, (u, v) => {
        const w = 0.25 * Math.sin(Math.PI * Math.min(1, 0.12 + v * 0.88)) ** 0.8;
        const s = (u * 2 - 1) * w;
        const curl = 0.5 * v ** 3;
        return [x * v ** 1.3 + s, y * v - curl * 0.8, z * v + Math.abs(s) * 0.5 + curl * 0.4];
      }),
    );
    extras.add(new Mesh(leaf, greens[i % 2]));
  });

  // little white filler flowers
  const white = paint("#fff7ee", { roughness: 0.8 });
  const gold = paint("#e2a85a");
  const dot = own(new IcosahedronGeometry(0.1, 1));
  [[-2.35, 1.55, 0.3], [2.4, 1.5, 0.35], [-1.42, 0.12, 1.05], [1.48, 0.1, 1.08], [-0.02, 0.1, 1.45], [-1.05, 1.55, 0.75], [1.12, 1.62, 0.8], [-0.62, 1.05, 1.15], [0.7, 1.05, 1.15]].forEach(([x, y, z], i) => {
    const f = new Group();
    for (let k = 0; k < 5; k++) {
      const p = new Mesh(dot, white);
      const a = (k / 5) * Math.PI * 2 + i;
      p.position.set(Math.cos(a) * 0.12, Math.sin(a) * 0.12, 0);
      f.add(p);
    }
    const eye = new Mesh(dot, gold);
    eye.scale.setScalar(0.6);
    eye.position.z = 0.09;
    f.add(eye);
    f.position.set(x, y, z).sub(TIE);
    extras.add(f);
  });

  // wrapping paper: a pleated cone, open at the front
  const wrap = new Group();
  wrap.position.copy(TIE);
  root.add(wrap);
  const cone = (from: number, to: number, top: number, wide: number, seed: number) =>
    own(
      sheet(64, 18, (u, v) => {
        const a = from + (to - from) * u;
        const pleat = Math.sin(a * 11 + seed) * 0.07 * v;
        const r = 0.17 + wide * v ** 0.92 + pleat;
        const rim = 0.16 * Math.sin(a * 5 + seed) + 0.1 * Math.sin(a * 13);
        return [Math.sin(a) * r, v * (top + rim * v), Math.cos(a) * r * 0.72 - 0.1 * v];
      }),
    );
  const back = new Mesh(cone(1.0, Math.PI * 2 - 1.0, 3.55, 1.95, 0), paint("#e9b9b8", { roughness: 0.85 }));
  const left = new Mesh(cone(-1.9, -0.62, 1.75, 1.6, 1), paint("#f6dcd6", { roughness: 0.85 }));
  const right = new Mesh(cone(0.62, 1.9, 1.75, 1.6, 2), paint("#f6dcd6", { roughness: 0.85 }));
  wrap.add(back, left, right);
  // stem ends below the ribbon
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const c = new CatmullRomCurve3([new Vector3(0, 0.1, 0), new Vector3(Math.cos(a) * 0.14, -0.4, Math.sin(a) * 0.14), new Vector3(Math.cos(a) * 0.34, -1.05 - (i % 3) * 0.09, Math.sin(a) * 0.3)]);
    wrap.add(new Mesh(own(new TubeGeometry(c, 6, 0.06, 5)), green));
  }

  // bow
  const bow = new Group();
  bow.position.copy(TIE).add(new Vector3(0, 0.02, 0.42));
  root.add(bow);
  const satin = paint("#e0506c", { roughness: 0.45 });
  const ball = own(new SphereGeometry(0.17, 14, 10));
  const knot = new Mesh(ball, satin);
  knot.scale.set(1, 1.05, 0.8);
  bow.add(knot);
  for (const side of [-1, 1]) {
    // a puffy teardrop, pinched at the knot
    const loop = own(
      sheet(18, 14, (u, v) => {
        const a = u * Math.PI * 2;
        const fat = Math.sin(Math.PI * v ** 0.72) ** 0.8;
        const fold = 1 - 0.16 * Math.cos(a * 2) * (1 - v);
        return [side * v * 0.98, 0.3 * v - 0.1 * v * v + Math.sin(a) * 0.36 * fat * fold, Math.cos(a) * 0.24 * fat];
      }),
    );
    const tail = own(
      sheet(5, 14, (u, v) => {
        const w = (u - 0.5) * (0.2 + 0.3 * v);
        const notch = v > 0.92 ? Math.abs(u - 0.5) * 0.3 : 0;
        return [side * (0.08 + 0.55 * v + 0.07 * Math.sin(v * 6)) + w, -1.35 * v - notch, 0.12 + 0.12 * Math.sin(v * 7 + side)];
      }),
    );
    bow.add(new Mesh(loop, satin), new Mesh(tail, satin));
  }

  // loose petals in the air
  const flake = own(
    sheet(4, 5, (u, v) => {
      const w = 0.13 * Math.sin(Math.PI * (0.1 + 0.85 * v));
      const s = (u * 2 - 1) * w;
      return [s, v * 0.3 - 0.15, s * s * 4 + 0.08 * v * v];
    }),
  );
  const loose = Array.from({ length: 16 }, (_, i) => {
    const m = new Mesh(flake, paint(petals[(i * 3) % petals.length], { emissive: new Color(petals[(i * 3) % petals.length]), emissiveIntensity: 0.25 }));
    m.visible = false;
    root.add(m);
    return m;
  });

  return { root, tulips, extras, wrap, bow, loose, dispose: () => trash.forEach((x) => x.dispose()) };
}

