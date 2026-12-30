// Named imports keep the three.js chunk to what is actually used.
import {
  BoxGeometry,
  Color,
  DirectionalLight,
  Group,
  HemisphereLight,
  InstancedMesh,
  MeshLambertMaterial,
  Object3D,
  OrthographicCamera,
  Raycaster,
  Scene,
  Vector2,
  WebGLRenderer,
} from "three";
import { buildBouquet, TIE_Y } from "@/lib/bouquet";

type Options = {
  host: HTMLElement;
  still: boolean;
  onBloom: (clientX: number, clientY: number) => void;
  onLost: () => void;
};

// Draws the bouquet into "host" and returns controls plus a cleanup function.
// Throws if WebGL is not available.
export function startBouquet({ host, still, onBloom, onLost }: Options) {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const canvas = renderer.domElement;
  canvas.style.cssText = "display:block;width:100%;height:100%;touch-action:pan-y";
  canvas.setAttribute("aria-hidden", "true");
  host.appendChild(canvas);

  const scene = new Scene();
  scene.add(new HemisphereLight("#ffffff", "#c9a0a0", 2.1));
  const sun = new DirectionalLight("#fff4ea", 1.3);
  sun.position.set(-4, 8, 10);
  scene.add(sun);

  const voxels = buildBouquet();
  const geometry = new BoxGeometry(0.94, 0.94, 0.94);
  const material = new MeshLambertMaterial();
  const mesh = new InstancedMesh(geometry, material, voxels.length);
  const color = new Color();
  voxels.forEach((v, i) => mesh.setColorAt(i, color.set(v.color)));

  // turn around the middle, sway around the ribbon
  const turn = new Group();
  const sway = new Group();
  sway.position.y = TIE_Y;
  mesh.position.y = -TIE_Y;
  sway.add(mesh);
  turn.add(sway);
  scene.add(turn);

  const camera = new OrthographicCamera();
  camera.position.set(0, 18, 100);
  camera.lookAt(0, 10, 0);

  // cubes drop into place from the bottom of the bouquet upwards
  const delays = voxels.map((v, i) => ((v.y + 16) / 52) * 2.2 + ((i * 37) % 100) / 400);
  const dummy = new Object3D();
  const place = (time: number) => {
    let done = true;
    voxels.forEach((v, i) => {
      const t = Math.min(1, Math.max(0, (time - delays[i]) / 0.45));
      if (t < 1) done = false;
      const ease = 1 - (1 - t) ** 3;
      dummy.position.set(v.x, v.y + (1 - ease) * 5, v.z);
      dummy.scale.setScalar(ease);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
    return done;
  };

  let yaw = 0.32;
  let grown = still;
  let frame = 0;
  let started = 0;
  place(still ? 100 : 0);

  const draw = () => {
    turn.rotation.y = yaw;
    renderer.render(scene, camera);
  };

  const tick = (now: number) => {
    started ||= now;
    const time = (now - started) / 1000;
    if (!grown) grown = place(time);
    sway.rotation.z = Math.sin(time * 1.1) * 0.035;
    sway.rotation.x = Math.sin(time * 0.7) * 0.02;
    draw();
    frame = requestAnimationFrame(tick);
  };

  let visible = true;
  const run = () => {
    cancelAnimationFrame(frame);
    if (still) draw();
    else if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    const height = Math.max(55, 40 / (w / h));
    camera.left = (-height * (w / h)) / 2;
    camera.right = (height * (w / h)) / 2;
    camera.top = height / 2;
    camera.bottom = -height / 2;
    camera.updateProjectionMatrix();
    draw();
  };

  const raycaster = new Raycaster();
  const tap = (clientX: number, clientY: number) => {
    const r = canvas.getBoundingClientRect();
    raycaster.setFromCamera(
      new Vector2(((clientX - r.left) / r.width) * 2 - 1, -((clientY - r.top) / r.height) * 2 + 1),
      camera,
    );
    mesh.computeBoundingSphere();
    const hit = raycaster.intersectObject(mesh)[0];
    if (hit?.instanceId !== undefined && voxels[hit.instanceId].bloom >= 0) onBloom(clientX, clientY);
  };

  let drag: { x: number; y: number; last: number; moved: boolean } | null = null;
  const down = (e: PointerEvent) => {
    drag = { x: e.clientX, y: e.clientY, last: e.clientX, moved: false };
    canvas.setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (!drag) return;
    if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8) drag.moved = true;
    yaw += (e.clientX - drag.last) * 0.012;
    drag.last = e.clientX;
    if (still) draw();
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
      yaw += by;
      draw();
    },
    dispose() {
      cancelAnimationFrame(frame);
      sizes.disconnect();
      seen.disconnect();
      document.removeEventListener("visibilitychange", run);
      canvas.removeEventListener("webglcontextlost", lost);
      geometry.dispose();
      material.dispose();
      mesh.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
