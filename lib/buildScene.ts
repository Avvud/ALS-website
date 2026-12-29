import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

/** Procedural building that is scaffolded, waterproofed, roofed and refurbished as `progress` runs 0 to 5. */
export type BuildScene = { setProgress(p: number): void; setRain(on: boolean): void; turn(dx: number): void; setActive(on: boolean): void; dispose(): void };

type Box = [x: number, y: number, z: number, sx: number, sy: number, sz: number, ry?: number, rz?: number, rx?: number];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (t: number) => { t = clamp(t); return t * t * (3 - 2 * t); };
const span = (p: number, a: number, b: number) => ease((p - a) / (b - a));
const F = 2.7; // storey height
const MAIN = { x: 2.2, w: 8, d: 7, floors: 3 };
const WING = { x: -4, w: 4.4, d: 6, floors: 2 };
const TOP = MAIN.floors * F;

export function createBuildScene(host: HTMLElement, reduced: boolean): BuildScene {
  const small = () => host.clientWidth < 861;
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.localClippingEnabled = true;
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");

  const scene = new THREE.Scene();
  const storm = new THREE.Color("#141c25"), clear = new THREE.Color("#3d5266");
  scene.background = storm.clone();
  scene.fog = new THREE.Fog(storm.clone(), 34, 85);
  const pm = new THREE.PMREMGenerator(renderer);
  const env = pm.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;
  scene.environmentIntensity = 0.28;
  pm.dispose();
  const camera = new THREE.PerspectiveCamera(32, 1, 1, 220);

  const sky = new THREE.HemisphereLight("#a9bfd6", "#2a2f33", 1.1);
  const sun = new THREE.DirectionalLight("#ffe6c4", 2.4);
  sun.position.set(14, 22, 16);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 17, bottom: -10, near: 1, far: 60 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.03;
  scene.add(sky, sun);

  const world = new THREE.Group();
  scene.add(world);
  const unit = new THREE.BoxGeometry(1, 1, 1), tube = new THREE.CylinderGeometry(1, 1, 1, 7);
  const trash: { dispose(): void }[] = [unit, tube, env];
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), eu = new THREE.Euler(), v = new THREE.Vector3(), s3 = new THREE.Vector3();

  const mat = (o: THREE.MeshStandardMaterialParameters) => { const m = new THREE.MeshStandardMaterial({ roughness: 0.85, ...o }); trash.push(m); return m; };
  const boxes = (list: Box[], material: THREE.Material, parent: THREE.Object3D = world, vary = 0) => {
    const mesh = new THREE.InstancedMesh(unit, material, list.length);
    const c = new THREE.Color();
    list.forEach(([x, y, z, sx, sy, sz, ry = 0, rz = 0, rx = 0], i) => {
      mesh.setMatrixAt(i, m4.compose(v.set(x, y, z), q.setFromEuler(eu.set(rx, ry, rz)), s3.set(sx, sy, sz)));
      if (vary) mesh.setColorAt(i, c.setScalar(1 - ((Math.sin(i * 91.7) * 43758.5) % 1 + 1) % 1 * vary));
    });
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.frustumCulled = false;
    parent.add(mesh);
    trash.push(mesh);
    return mesh;
  };
  const poles = (list: [THREE.Vector3, THREE.Vector3, number][], material: THREE.Material, parent: THREE.Object3D = world) => {
    const mesh = new THREE.InstancedMesh(tube, material, list.length), up = new THREE.Vector3(0, 1, 0), d = new THREE.Vector3();
    list.forEach(([a, b, r], i) => {
      d.subVectors(b, a);
      const len = d.length();
      mesh.setMatrixAt(i, m4.compose(v.addVectors(a, b).multiplyScalar(0.5), q.setFromUnitVectors(up, d.normalize()), s3.set(r, len, r)));
    });
    mesh.castShadow = true;
    mesh.frustumCulled = false;
    parent.add(mesh);
    trash.push(mesh);
    return mesh;
  };
  const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);

  // Ground and quiet city blocks
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), mat({ color: "#3a4148", roughness: 0.55, metalness: 0.1 }));
  ground.rotation.x = -Math.PI / 2;
  ground.receiveShadow = true;
  world.add(ground);
  boxes([[0, 0.06, 0.4, 19, 0.12, 14]], mat({ color: "#7d8387" }));
  const city: Box[] = [];
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI * 2, r = 66 + (i * 7) % 17, h = 12 + (i * 37) % 24;
    city.push([Math.cos(a) * r, h / 2, Math.sin(a) * r, 9 + (i % 3) * 3, h, 9 + (i % 4), a]);
  }
  boxes(city, mat({ color: "#3b4753", roughness: 1 })).castShadow = false;

  // Façade kit shared by the worn and the refurbished skins
  const wall: Box[] = [], trim: Box[] = [], frame: Box[] = [], glass: Box[] = [], stains: [number, number, number, number, number][] = [];
  const facade = (cx: number, cz: number, width: number, floors: number, ry: number, off: number) => {
    const n = Math.round(width / 2), bw = width / n, sin = Math.sin(ry), cos = Math.cos(ry);
    const put = (list: Box[], u: number, y: number, o: number, sx: number, sy: number, sz: number) => list.push([cx + u * cos + (off + o) * sin, y, cz - u * sin + (off + o) * cos, sx, sy, sz, ry]);
    for (let f = 0; f < floors; f++) for (let b = 0; b < n; b++) {
      const u = -width / 2 + bw * (b + 0.5), y = f * F, door = f === 0 && b === 1;
      put(wall, u, y + (door ? 0.06 : 0.42), 0, bw, door ? 0.12 : 0.84, 0.24);
      put(wall, u, y + 2.48, 0, bw, 0.44, 0.24);
      put(wall, u - bw / 2 + 0.17, y + 1.35, 0, 0.34, F, 0.24);
      put(wall, u + bw / 2 - 0.17, y + 1.35, 0, 0.34, F, 0.24);
      const gh = door ? 2.14 : 1.42, gy = y + (door ? 1.19 : 1.55), gw = bw - 0.68;
      put(glass, u, gy, -0.06, gw, gh, 0.03);
      put(frame, u, gy, -0.03, 0.05, gh, 0.07);
      put(frame, u, gy + gh / 2 - 0.03, -0.03, gw, 0.06, 0.07);
      put(frame, u, gy - gh / 2 + 0.03, -0.03, gw, 0.06, 0.07);
      if (!door) { put(trim, u, y + 0.86, 0.09, gw + 0.2, 0.07, 0.34); put(trim, u, y + 2.24, 0.13, gw + 0.34, 0.07, 0.42); stains.push([cx + u * cos + (off + 0.13) * sin, y + 0.42, cz - u * sin + (off + 0.13) * cos, gw + 0.2, ry]); }
    }
    for (let f = 1; f <= floors; f++) put(trim, 0, f * F - 0.02, 0.06, width + 0.1, 0.14, 0.3);
  };
  for (const b of [MAIN, WING]) {
    facade(b.x, 0, b.w, b.floors, 0, b.d / 2);
    facade(b.x, 0, b.w, b.floors, Math.PI, b.d / 2);
    facade(b.x, 0, b.d, b.floors, Math.PI / 2, b.w / 2);
    facade(b.x, 0, b.d, b.floors, -Math.PI / 2, b.w / 2);
  }
  const hx = MAIN.w / 2, hz = MAIN.d / 2;
  const parapet: Box[] = [
    [MAIN.x, TOP + 0.35, hz, MAIN.w + 0.3, 0.7, 0.2], [MAIN.x, TOP + 0.35, -hz, MAIN.w + 0.3, 0.7, 0.2],
    [MAIN.x + hx, TOP + 0.35, 0, 0.2, 0.7, MAIN.d], [MAIN.x - hx, TOP + 0.35, 0, 0.2, 0.7, MAIN.d],
  ];
  const bulk: Box[] = [[MAIN.x + 2.1, TOP + 1.05, -1.7, 2.6, 2.1, 2.2]];
  const newClip = new THREE.Plane(V(0, 1, 0), 0), oldClip = new THREE.Plane(V(0, -1, 0), 0);
  const worn = mat({ color: "#8d8a83", roughness: 1, clippingPlanes: [oldClip], clipShadows: true }), fresh = mat({ color: "#e9ebe9", roughness: 0.8, clippingPlanes: [newClip], clipShadows: true });
  const wornTrim = mat({ color: "#6f6c66", roughness: 1, clippingPlanes: [oldClip], clipShadows: true }), freshTrim = mat({ color: "#2b3d55", clippingPlanes: [newClip], clipShadows: true });
  const skin = [...wall, ...parapet, ...bulk];
  boxes(skin, worn, world, 0.24);
  boxes(skin, fresh);
  boxes(trim, wornTrim, world, 0.3);
  boxes(trim, freshTrim);
  boxes(frame, mat({ color: "#20262c", metalness: 0.5, roughness: 0.45 }));
  // Rooms light up unevenly at handover, as they would in use.
  const pane = () => mat({ color: "#1b2a36", metalness: 0.75, roughness: 0.14, emissive: "#ffc979", emissiveIntensity: 0 });
  const rooms = [1, 0.4, 0.05].map((glow, g) => {
    const m = pane();
    m.envMapIntensity = 2.4;
    boxes(glass.filter((_, i) => [0, 1, 0, 2, 0, 1, 2, 0, 1][(i * 5) % 9] === g), m).castShadow = false;
    return { m, glow };
  });
  boxes([[MAIN.x, TOP / 2, 0, MAIN.w - 0.5, TOP - 0.1, MAIN.d - 0.5], [WING.x, WING.floors * F / 2, 0, WING.w - 0.5, WING.floors * F - 0.1, WING.d - 0.5]], mat({ color: "#171c21" })).castShadow = false;

  // Water marks below sills and parapet on the worn skin
  const cv = document.createElement("canvas");
  cv.width = 128; cv.height = 128;
  const cx = cv.getContext("2d")!;
  for (let i = 0; i < 26; i++) {
    const x = (i * 47) % 128, l = 40 + (i * 31) % 88, g = cx.createLinearGradient(0, 0, 0, l);
    g.addColorStop(0, "rgba(24,22,18,.55)"); g.addColorStop(1, "rgba(24,22,18,0)");
    cx.fillStyle = g; cx.fillRect(x, 0, 2 + (i % 5) * 2, l);
  }
  const streak = new THREE.CanvasTexture(cv);
  const stainMat = new THREE.MeshBasicMaterial({ map: streak, transparent: true, depthWrite: false, clippingPlanes: [oldClip] });
  const flat = new THREE.PlaneGeometry(1, 1);
  trash.push(streak, stainMat, flat);
  const addStain = (x: number, y: number, z: number, w: number, h: number, ry: number) => { const m = new THREE.Mesh(flat, stainMat); m.position.set(x, y, z); m.rotation.y = ry; m.scale.set(w, h, 1); world.add(m); };
  stains.forEach(([x, y, z, w, ry]) => addStain(x, y, z, w, 0.8, ry));
  addStain(MAIN.x, TOP - 0.25, hz + 0.135, MAIN.w, 0.9, 0);
  addStain(MAIN.x + hx + 0.135, TOP - 0.25, 0, MAIN.d, 0.9, Math.PI / 2);

  // Flat roof: bare slab, standing water, then membrane rolled across
  boxes([[MAIN.x, TOP + 0.02, 0, MAIN.w, 0.16, MAIN.d]], mat({ color: "#6d6c68", roughness: 1 }));
  const puddle = mat({ color: "#26343f", metalness: 0.6, roughness: 0.06, transparent: true, opacity: 0.8 });
  const pg = new THREE.CircleGeometry(1, 40);
  trash.push(pg);
  ([[0.6, 1.2, 2, 1.3], [3.9, 1.6, 1.4, 1.1], [0, -1.7, 1.5, 1]] as const).forEach(([x, z, a, b]) => { const m = new THREE.Mesh(pg, puddle); m.rotation.x = -Math.PI / 2; m.position.set(x, TOP + 0.115, z); m.scale.set(a, b, 1); world.add(m); });
  const rollClip = new THREE.Plane(V(-1, 0, 0), 0);
  const strips: Box[] = [];
  for (let i = 0; i < 7; i++) strips.push([MAIN.x, TOP + 0.13 + (i % 2) * 0.012, -hz + 0.5 + i, MAIN.w - 0.2, 0.05, 1.04]);
  const memb = mat({ color: "#4f7f69", roughness: 0.62, clippingPlanes: [rollClip], clipShadows: true });
  boxes(strips, memb, world, 0.12);
  boxes([[MAIN.x, TOP + 0.36, hz - 0.13, MAIN.w - 0.2, 0.46, 0.05], [MAIN.x, TOP + 0.36, -hz + 0.13, MAIN.w - 0.2, 0.46, 0.05]], memb);
  const roll = new THREE.Mesh(tube, mat({ color: "#3d6453" }));
  roll.rotation.x = Math.PI / 2; roll.scale.set(0.26, MAIN.d - 0.4, 0.26); roll.castShadow = true;
  world.add(roll);

  // Wing roof: steel rafters first, then tiles set course by course
  const eave = WING.floors * F, half = WING.w / 2 + 0.5, rise = 1.7, slope = Math.atan2(rise, half), run = Math.hypot(rise, half);
  const rafters: Box[] = [];
  for (let i = 0; i < 8; i++) { const z = -WING.d / 2 + (WING.d / 7) * i; for (const d of [-1, 1]) rafters.push([WING.x + (d * half) / 2, eave + rise / 2, z, run, 0.14, 0.1, 0, -d * slope]); }
  for (let j = 0; j < 5; j++) for (const d of [-1, 1]) { const t = (j + 0.5) / 5; rafters.push([WING.x + d * half * t, eave + rise * (1 - t) + 0.1, 0, 0.09, 0.07, WING.d + 0.5]); }
  boxes(rafters, mat({ color: "#39434d", metalness: 0.65, roughness: 0.45 }));
  const cols = 14, rows = 9, tiles: { x: number; y: number; z: number; d: number; at: number }[] = [];
  for (const d of [-1, 1]) for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const t = 1 - (r + 0.5) / rows;
    tiles.push({ x: WING.x + d * half * t, y: eave + rise * (1 - t) + 0.2, z: -WING.d / 2 - 0.2 + ((WING.d + 0.4) / cols) * (c + 0.5), d, at: (r + c / cols) / (rows + 1) });
  }
  const tileMesh = boxes(tiles.map((t) => [t.x, t.y, t.z, 1, 1, 1] as Box), mat({ color: "#a5543c", roughness: 0.75 }), world, 0.22);
  const ridge = boxes([[WING.x, eave + rise + 0.24, 0, 0.42, 0.16, WING.d + 0.5]], mat({ color: "#8a4330" }));
  const layTiles = (p: number) => {
    tiles.forEach((t, i) => {
      const k = ease((p - t.at * 0.86) / 0.14);
      tileMesh.setMatrixAt(i, m4.compose(v.set(t.x, t.y + (1 - k) * 0.6, t.z), q.setFromEuler(eu.set(0, 0, -t.d * (slope - 0.05))), k < 0.01 ? s3.setScalar(0) : s3.set((run / rows) * 1.22, 0.07, ((WING.d + 0.4) / cols) * 0.94)));
    });
    tileMesh.instanceMatrix.needsUpdate = true;
    ridge.visible = p > 0.97;
  };

  // Scaffold around the front and right faces
  const scafClip = new THREE.Plane(V(0, -1, 0), 0);
  const steel = mat({ color: "#aeb6bd", metalness: 0.75, roughness: 0.38, clippingPlanes: [scafClip], clipShadows: true });
  const boards = mat({ color: "#8d4a38", roughness: 0.9, clippingPlanes: [scafClip], clipShadows: true });
  const pole: [THREE.Vector3, THREE.Vector3, number][] = [], deck: Box[] = [];
  const LIFT = 1.95, H = TOP + 1.9;
  const face = (ox: number, oz: number, ux: number, uz: number, nx: number, nz: number, len: number, height: number) => {
    const n = Math.round(len / 1.9), step = len / n, P = (i: number, y: number, o: number) => V(ox + ux * step * i + nx * o, y, oz + uz * step * i + nz * o);
    const levels = Math.floor(height / LIFT);
    for (let i = 0; i <= n; i++) for (const o of [0.35, 1.35]) pole.push([P(i, 0, o), P(i, height, o), 0.045]);
    for (let l = 1; l <= levels; l++) {
      const y = l * LIFT;
      for (const o of [0.35, 1.35]) pole.push([P(0, y, o), P(n, y, o), 0.035]);
      pole.push([P(0, y + 1, 1.35), P(n, y + 1, 1.35), 0.028], [P(0, y + 0.5, 1.35), P(n, y + 0.5, 1.35), 0.028]);
      for (let i = 0; i <= n; i++) pole.push([P(i, y, 0.2), P(i, y, 1.5), 0.032]);
      const mid = P(n / 2, y + 0.07, 0.85);
      deck.push([mid.x, mid.y, mid.z, Math.abs(ux) * len || 0.92, 0.07, Math.abs(uz) * len || 0.92]);
    }
    for (let l = 0; l < levels; l++) for (let i = l % 2; i < n; i += 2) pole.push([P(i, l * LIFT, 1.38), P(i + 1, (l + 1) * LIFT, 1.38), 0.028]);
  };
  face(MAIN.x - hx, hz, 1, 0, 0, 1, MAIN.w + 1.35, H);
  face(MAIN.x + hx, hz, 0, -1, 1, 0, MAIN.d, H);
  face(WING.x - WING.w / 2, WING.d / 2, 1, 0, 0, 1, WING.w - 0.2, eave + 0.8);
  poles(pole, steel);
  boxes(deck, boards, world, 0.25);

  // Tower crane
  const crane = new THREE.Group(), jib = new THREE.Group(), yellow = mat({ color: "#e0a21a", roughness: 0.55, metalness: 0.25 });
  crane.position.set(-3.5, 0, -7.5);
  const lattice = (len: number, w: number, st: number, make: (a: number, b: number, c: number) => THREE.Vector3) => {
    const out: [THREE.Vector3, THREE.Vector3, number][] = [], c = [[-w, -w], [w, -w], [w, w], [-w, w]];
    c.forEach(([a, b]) => out.push([make(0, a, b), make(len, a, b), 0.075]));
    for (let t = 0, k = 0; t < len - 0.01; t += st, k++) c.forEach(([a, b], i) => { const [a2, b2] = c[(i + 1) % 4]; out.push([make(t, k % 2 ? a : a2, k % 2 ? b : b2), make(Math.min(len, t + st), k % 2 ? a2 : a, k % 2 ? b2 : b), 0.035], [make(t, a, b), make(t, a2, b2), 0.035]); });
    return out;
  };
  const CH = 13.6;
  poles(lattice(CH, 0.55, 1.3, (t, a, b) => V(a, t, b)), yellow, crane);
  jib.position.y = CH + 0.4;
  poles([...lattice(19, 0.42, 1.2, (t, a, b) => V(t, a + 0.4, b)), ...lattice(6, 0.42, 1.2, (t, a, b) => V(-t, a + 0.4, b)), [V(0, 0, 0), V(0, 4, 0), 0.14], [V(0, 4, 0), V(13, 0.8, 0), 0.03], [V(0, 4, 0), V(-5.6, 0.8, 0), 0.03]], yellow, jib);
  boxes([[-5.2, -0.5, 0, 1.6, 1.7, 1.3]], mat({ color: "#767b7f" }), jib);
  boxes([[0.9, -0.2, 0.9, 1.1, 1.3, 1]], mat({ color: "#d9dcdd" }), jib);
  const hook = new THREE.Group(), cable = new THREE.Mesh(tube, mat({ color: "#111" })), load = boxes([[0, -0.3, 0, 1.7, 0.09, 1.2], [0, 0, 0, 1.5, 0.5, 1]], mat({ color: "#a5543c" }), hook);
  hook.position.x = 7.5; hook.add(cable); jib.add(hook); crane.add(jib); world.add(crane);

  // Rain
  const N = small() ? 700 : 1500, rp = new Float32Array(N * 6), re = new Float32Array(N * 2);
  for (let i = 0; i < N; i++) { const x = ((i * 0.61803) % 1) * 44 - 22, y = ((i * 0.7548) % 1) * 30, z = ((i * 0.5698) % 1) * 40 - 14; rp.set([x, y, z, x, y, z], i * 6); re[i * 2 + 1] = 0.55 + (i % 5) * 0.12; }
  const rg = new THREE.BufferGeometry();
  rg.setAttribute("position", new THREE.BufferAttribute(rp, 3));
  rg.setAttribute("tail", new THREE.BufferAttribute(re, 1));
  const rm = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { t: { value: 0 }, a: { value: 0.5 } },
    vertexShader: "attribute float tail;uniform float t;varying float k;void main(){vec3 p=position;float f=mod(p.y-t*24.,30.);p.y=f+tail;p.x+=(f+tail)*.07;k=step(.01,tail);gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",
    fragmentShader: "uniform float a;varying float k;void main(){gl_FragColor=vec4(.78,.87,.95,a*(1.-k*.85));}",
  });
  const rain = new THREE.LineSegments(rg, rm);
  rain.frustumCulled = false;
  scene.add(rain);
  trash.push(rg, rm, ground.geometry);

  // Camera stops per chapter: yaw, height, distance, target height, target x
  const stops = [[0.62, 7, 36, 6.4, 0.4], [0.82, 6, 34, 6.4, 1], [0.95, 20, 29, 7.4, 1.4], [-0.42, 15, 29, 6.6, -0.6], [0.5, 5.5, 33, 6, 0.4], [0.7, 8.5, 37, 6.4, 0]];
  let goal = 0, now = -1, laid = -1, rainOn = true, rainAmt = 1, yaw = 0, spin = 0, active = false, raf = 0, last = 0;
  const resize = () => {
    const w = host.clientWidth, h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    // Leave the copy side clear: left on wide screens, bottom on phones.
    if (small()) camera.setViewOffset(w, h, 0, h * 0.2, w, h); else camera.setViewOffset(w, h, -w * 0.17, 0, w, h);
    camera.updateProjectionMatrix();
    if (!active) draw(0);
  };
  const apply = (p: number) => {
    const up = span(p, 0.35, 1.35), down = span(p, 4.25, 4.95);
    scafClip.constant = up * (1 - down) * (H + 0.4) - 0.05;
    const sweep = MAIN.x - hx + span(p, 1.45, 2.25) * MAIN.w;
    rollClip.constant = sweep;
    roll.position.set(sweep, TOP + 0.4, 0);
    roll.visible = p > 1.42 && p < 2.28;
    puddle.opacity = 0.8 * (1 - span(p, 1.1, 1.6));
    const tp = clamp((p - 2.3) / 0.6);
    if (tp !== laid) { layTiles(tp); laid = tp; }
    const line = (TOP + 2.4) * (1 - span(p, 3.4, 4.25)) - 0.1;
    newClip.constant = -line; oldClip.constant = line;
    rooms.forEach((r) => { r.m.emissiveIntensity = span(p, 4.5, 5) * 0.85 * r.glow; });
    const day = span(p, 0.6, 4.2);
    (scene.background as THREE.Color).lerpColors(storm, clear, day);
    (scene.fog as THREE.Fog).color.copy(scene.background as THREE.Color);
    sun.intensity = 1.5 + day * 2; sky.intensity = 0.9 + day * 0.7;
    const i = Math.min(4, Math.floor(p)), t = ease(p - i), S = stops[i].map((a, k) => a + (stops[i + 1][k] - a) * t);
    const a = S[0] + yaw, dist = S[2] * (small() ? 1.62 : Math.max(1, 1.55 / camera.aspect));
    const tx = S[4], fog = scene.fog as THREE.Fog;
    fog.near = dist + 4; fog.far = dist + 78;
    camera.position.set(tx + Math.sin(a) * dist, S[1], Math.cos(a) * dist);
    camera.lookAt(tx, S[3], 0);
    const lift = span(p, 2.1, 2.5) * (1 - span(p, 2.95, 3.4));
    jib.rotation.y = -0.15 - span(p, 0.4, 1.4) * 0.6 - span(p, 1.7, 2.4) * 0.85 + span(p, 3.2, 4.8) * 1.75;
    const drop = 2.4 + lift * 2.6;
    hook.position.y = -drop; cable.scale.set(0.025, drop, 0.025); cable.position.y = drop / 2;
    load.visible = p > 1.7 && p < 2.8;
  };
  const draw = (ms: number) => {
    const dt = clamp((ms - last) / 1000 || 0, 0, 0.05); // the first frame can be stamped before setActive ran
    last = ms;
    if (now < 0 || reduced) now = goal; else now += (goal - now) * (1 - Math.exp(-dt * 7));
    if (Math.abs(goal - now) < 0.0005) now = goal;
    yaw += spin; spin *= Math.exp(-dt * 5);
    apply(now);
    rainAmt += ((rainOn ? 1 : 0) - rainAmt) * (reduced ? 1 : 1 - Math.exp(-dt * 4));
    rm.uniforms.a.value = 0.42 * rainAmt * (1 - 0.6 * span(now, 4.3, 5));
    rain.visible = rainAmt > 0.01;
    if (!reduced) rm.uniforms.t.value += dt;
    renderer.render(scene, camera);
  };
  const loop = (ms: number) => { raf = requestAnimationFrame(loop); draw(ms); };
  const ro = new ResizeObserver(resize);
  ro.observe(host);
  resize();
  return {
    setProgress(p) { goal = clamp(p, 0, 5); if (!active) draw(0); },
    setRain(on) { rainOn = on; },
    turn(dx) { yaw += dx; spin = reduced ? 0 : dx * 0.6; },
    setActive(on) { if (on === active) return; active = on; if (on) { last = performance.now(); raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf); },
    dispose() { cancelAnimationFrame(raf); ro.disconnect(); trash.forEach((t) => t.dispose()); renderer.dispose(); renderer.domElement.remove(); },
  };
}
