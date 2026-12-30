// Named imports keep the three.js chunk to what is actually used.
import {
  CanvasTexture,
  DirectionalLight,
  HalfFloatType,
  HemisphereLight,
  LinearFilter,
  LinearMipmapLinearFilter,
  Mesh,
  NoColorSpace,
  OrthographicCamera,
  PerspectiveCamera,
  PlaneGeometry,
  Raycaster,
  Scene,
  ShaderMaterial,
  Vector2,
  WebGLRenderer,
  WebGLRenderTarget,
} from "three";
import { buildModel, type Tulip } from "@/lib/bouquetModel";

type Options = {
  host: HTMLElement;
  still: boolean;
  /** the word the picture is written with */
  word: string;
  onBloom: (clientX: number, clientY: number) => void;
  onLost: () => void;
};

// size of one letter on screen, in CSS pixels
const CELL_W = 2.4;
const CELL_H = 4;

const clamp = (x: number) => Math.min(1, Math.max(0, x));
const easeOut = (x: number) => 1 - (1 - clamp(x)) ** 3;
const pop = (x: number) => {
  const t = clamp(x) - 1;
  return 1 + 2.4 * t ** 3 + 1.4 * t ** 2;
};

// All letters of the word side by side, followed by a small dot for dark areas.
function letterAtlas(word: string) {
  const w = 32;
  const h = 54;
  const canvas = document.createElement("canvas");
  canvas.width = w * (word.length + 1);
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "700 50px ui-monospace, Menlo, Consolas, monospace";
  [...word, "."].forEach((c, i) => ctx.fillText(c, w * (i + 0.5), h * 0.5, w));
  const map = new CanvasTexture(canvas);
  map.colorSpace = NoColorSpace;
  map.minFilter = LinearMipmapLinearFilter;
  return map;
}

// Draws a 3D bouquet, then redraws the picture using nothing but letters.
// Throws if WebGL is not available.
export function startBouquet({ host, still, word, onBloom, onLost }: Options) {
  const renderer = new WebGLRenderer({ antialias: false, powerPreference: "low-power" });
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y";
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  const scene = new Scene();
  scene.add(new HemisphereLight("#fff0ea", "#6a3040", 1.5));
  const sun = new DirectionalLight("#fff1e2", 4.2);
  sun.position.set(-5, 6, 5);
  const rim = new DirectionalLight("#ff9aa8", 1.4);
  rim.position.set(6, 2, -3);
  scene.add(sun, rim);
  const model = buildModel();
  scene.add(model.root);
  const camera = new PerspectiveCamera(26, 1, 1, 60);

  // the 3D picture, a few samples per letter
  const target = new WebGLRenderTarget(4, 4, { type: HalfFloatType, minFilter: LinearFilter, magFilter: LinearFilter });
  const atlas = letterAtlas(word);
  const letters = new ShaderMaterial({
    uniforms: {
      picture: { value: target.texture },
      atlas: { value: atlas },
      grid: { value: new Vector2(1, 1) },
      count: { value: word.length },
      time: { value: 0 },
    },
    vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }",
    fragmentShader: `
      uniform sampler2D picture, atlas;
      uniform vec2 grid;
      uniform float count, time;
      varying vec2 vUv;
      void main() {
        vec2 at = vUv * grid;
        vec2 cell = floor(at);
        vec2 inside = at - cell;
        vec2 px = 1. / grid;
        vec4 c = vec4(0.);
        for (int y = 0; y < 2; y++) for (int x = 0; x < 2; x++)
          c += texture2D(picture, (cell + vec2(.25) + .5 * vec2(x, y)) * px) * .25;
        vec3 color = pow(clamp(c.rgb, 0., 1.), vec3(1. / 2.2));
        float light = dot(color, vec3(.3, .59, .11));
        // the word runs along each row, shifted a little from row to row
        float slot = mod(cell.x + cell.y * 3., count);
        if (light < .14) slot = count;
        // take the mip level from the smooth coordinate, to avoid seams between letters
        vec2 size = vec2(count + 1., 1.);
        float ink = textureGrad(atlas, vec2((slot + inside.x) / size.x, inside.y), dFdx(at) / size, dFdy(at) / size).a;
        float shimmer = .93 + .07 * sin(cell.x * .19 - cell.y * .13 + time * 2.2);
        vec3 back = mix(vec3(.105, .025, .045), vec3(.19, .05, .075), smoothstep(.75, .0, distance(vUv, vec2(.5, .58))));
        vec3 lit = min(color * 1.35 * shimmer + .03, vec3(1.));
        vec3 drawn = mix(color * .55, lit, ink);
        gl_FragColor = vec4(mix(back, drawn, smoothstep(.15, .6, c.a)), 1.);
      }`,
    depthTest: false,
    depthWrite: false,
  });
  const page = new Scene();
  const plane = new PlaneGeometry(2, 2);
  page.add(new Mesh(plane, letters));
  const flat = new OrthographicCamera();

  let yaw = 0;
  let push = 0; // how far she has turned it
  let speed = 0;
  let last = 0;
  let clock = still ? 20 : 0;

  const pose = (t: number, dt: number) => {
    // a slow gust travels across the flowers
    const gust = 0.75 + 0.35 * Math.sin(t * 0.43);
    const wave = (x: number, phase = 0) => (still ? 0 : gust * (Math.sin(t * 1.25 - x * 0.85 + phase) + 0.4 * Math.sin(t * 2.1 - x * 1.4)));

    for (const k of model.tulips) {
      const grow = easeOut((t - k.delay) / 1.5);
      const open = easeOut((t - k.delay - 1.1) / 1.9);
      k.joy = Math.max(0, k.joy - dt * 0.35);
      k.group.scale.setScalar(Math.max(0.001, grow));
      k.group.rotation.z = -0.05 * wave(k.x);
      k.group.rotation.x = 0.03 * wave(k.x, 1.4);
      k.bloom.scale.setScalar(0.42 + 0.5 * open + 0.08 * k.joy);
      const breathe = still ? 0 : 0.11 * Math.sin(t * 0.6 + k.phase);
      k.bloom.morphTargetInfluences![0] = open * (0.2 + breathe) + 0.75 * Math.sin((Math.min(1, k.joy) * Math.PI) / 2);
    }
    const leaves = easeOut((t - 0.9) / 1.5);
    model.extras.scale.setScalar(Math.max(0.001, leaves));
    model.extras.rotation.z = -0.03 * wave(0.4);
    const paper = easeOut((t - 1.4) / 1.3);
    model.wrap.scale.set(Math.max(0.001, 0.3 + 0.7 * paper), Math.max(0.001, paper), Math.max(0.001, 0.3 + 0.7 * paper));
    model.wrap.visible = paper > 0;
    model.wrap.rotation.z = -0.012 * wave(0);
    const tied = pop((t - 2.4) / 0.7);
    model.bow.visible = t > 2.4;
    model.bow.scale.setScalar(Math.max(0.001, tied));
    model.bow.rotation.z = 0.05 * wave(0, 0.6);

    model.loose.forEach((m, i) => {
      const life = 7 + (i % 5);
      const s = t - 3 - i * 0.75;
      m.visible = s > 0;
      if (!m.visible) return;
      const f = (s % life) / life;
      const x0 = (((i * 73) % 100) / 100 - 0.5) * 6.4;
      m.position.set(x0 + Math.sin(f * 7 + i) * 0.55 + f * 0.9, 4.1 - f * 8.4, ((i * 37) % 10) / 5 - 0.2);
      m.rotation.set(s * 1.3 + i, s * 0.9, s * 0.7 + i);
    });

    if (!drag) {
      push += speed * dt;
      speed *= Math.exp(-2.2 * dt);
      push *= Math.exp(-0.35 * dt); // it slowly turns back to face her
    }
    yaw = push + (still ? 0 : 0.2 * Math.sin(t * 0.45));
    model.root.rotation.y = yaw;
    model.root.rotation.z = -0.07;
  };

  const draw = () => {
    renderer.setRenderTarget(target);
    renderer.setClearColor(0x000000, 0);
    renderer.clear();
    renderer.render(scene, camera);
    renderer.setRenderTarget(null);
    letters.uniforms.time.value = still ? 0 : clock;
    renderer.render(page, flat);
  };

  let frame = 0;
  const tick = (now: number) => {
    const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
    last = now;
    clock += dt;
    pose(clock, dt);
    draw();
    frame = requestAnimationFrame(tick);
  };

  let visible = true;
  const run = () => {
    cancelAnimationFrame(frame);
    last = 0;
    if (still) {
      pose(clock, 0);
      draw();
    } else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 3));
    renderer.setSize(w, h, false);
    const cols = Math.round(w / CELL_W);
    const rows = Math.round(h / CELL_H);
    letters.uniforms.grid.value.set(cols, rows);
    target.setSize(cols * 4, rows * 4);
    camera.aspect = w / h;
    // fit the whole bouquet in both directions
    const half = Math.tan((camera.fov * Math.PI) / 360);
    const far = Math.max(3.55 / half, 2.85 / (half * camera.aspect)) + 1;
    camera.position.set(0, 0.2 + far * 0.16, far);
    camera.lookAt(0, 0.05, 0);
    camera.updateProjectionMatrix();
    if (still) run();
  };

  const raycaster = new Raycaster();
  const cheer = (k: Tulip) => {
    k.joy = 1;
    if (still) run();
  };
  const tap = (clientX: number, clientY: number) => {
    const r = canvas.getBoundingClientRect();
    raycaster.setFromCamera(new Vector2(((clientX - r.left) / r.width) * 2 - 1, 1 - ((clientY - r.top) / r.height) * 2), camera);
    const hit = raycaster.intersectObjects(model.tulips.map((k) => k.bloom), false)[0];
    const k = hit && model.tulips.find((one) => one.bloom === hit.object);
    if (!k) return;
    cheer(k);
    onBloom(clientX, clientY);
  };

  let drag: { x: number; y: number; last: number; moved: boolean } | null = null;
  const down = (e: PointerEvent) => {
    drag = { x: e.clientX, y: e.clientY, last: e.clientX, moved: false };
    speed = 0;
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) drag.moved = true;
    const by = (e.clientX - drag.last) * 0.011;
    push += by;
    speed = by * 22;
    drag.last = e.clientX;
    if (still) run();
  };
  const up = (e: PointerEvent) => {
    if (drag && !drag.moved) tap(e.clientX, e.clientY);
    drag = null;
  };
  const cancel = () => (drag = null);
  const lost = (e: Event) => {
    e.preventDefault();
    onLost();
  };

  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", cancel);
  canvas.addEventListener("webglcontextlost", lost);
  document.addEventListener("visibilitychange", run);
  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    run();
  });
  seen.observe(host);
  resize();
  run();

  return {
    rotate(by: number) {
      push += by;
      if (still) run();
    },
    dispose() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      document.removeEventListener("visibilitychange", run);
      canvas.removeEventListener("webglcontextlost", lost);
      model.dispose();
      plane.dispose();
      letters.dispose();
      atlas.dispose();
      target.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
