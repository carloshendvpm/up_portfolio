import * as THREE from 'three';
import { SHAPES } from './shapes';

/** Quadro de pinos: cada símbolo vira um mapa de altura e cor, e os pinos sobem até ele. */
const N = 46;
const STEP = 0.1;
const HALF = ((N - 1) * STEP) / 2;

type Draw = (g: CanvasRenderingContext2D) => void;
const fit = (g: CanvasRenderingContext2D, box: string, size: number) => {
  const [x, y, w, h] = box.split(' ').map(Number);
  const s = size / Math.max(w, h);
  g.translate(50 - (w * s) / 2, 50 - (h * s) / 2);
  g.scale(s, s);
  g.translate(-x, -y);
};

/** Desenhos num quadro de 100 por 100. Quanto mais opaco, mais alto o pino. */
export const MARKS: Record<string, Draw> = {
  pagaae(g) {
    fit(g, SHAPES.balao.box, 80);
    g.fillStyle = 'rgb(24 140 92 / .72)'; g.fill(new Path2D(SHAPES.balao.d));
    g.strokeStyle = '#ffe066'; g.lineWidth = 6.5; g.lineCap = g.lineJoin = 'round';
    g.globalCompositeOperation = 'destination-out'; g.stroke(new Path2D('M25.5 27.500 32 34l13-13.500'));
    g.globalCompositeOperation = 'source-over'; g.stroke(new Path2D('M25.5 27.500 32 34l13-13.500'));
  },
  prontae(g) {
    fit(g, SHAPES.sino.box, 82);
    g.fillStyle = '#ff6a1f'; g.fill(new Path2D(SHAPES.sino.d));
    g.globalCompositeOperation = 'source-atop';
    g.strokeStyle = '#ffd08a'; g.lineWidth = 6; g.lineCap = 'round'; g.stroke(new Path2D('M22 52a30 30 0 0 1 17-20'));
  },
  listinha(g) {
    g.fillStyle = 'rgb(46 160 130 / .8)';
    g.fill(new Path2D('M16 46h68v40a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4Z'));
    g.fillStyle = '#54c9a9'; g.fillRect(11, 32, 78, 16);
    g.fillStyle = '#ff7a62'; g.fillRect(43, 32, 14, 58);
    g.strokeStyle = '#ff7a62'; g.lineWidth = 7; g.lineJoin = 'round';
    g.stroke(new Path2D('M50 31C40 8 22 8 24 20c1 8 14 11 26 11C62 31 75 28 76 20 78 8 60 8 50 31Z'));
  },
  linkpilot(g) {
    g.strokeStyle = 'rgb(110 226 208 / .8)'; g.lineWidth = 11; g.lineCap = 'round';
    g.stroke(new Path2D('M28 20V80M28 60C30 42 74 58 74 28'));
    g.fillStyle = '#f2f6ff';
    for (const [x, y] of [[28, 18], [28, 82], [74, 26]]) { g.beginPath(); g.arc(x, y, 12, 0, 7); g.fill(); }
  },
  gatos(g) {
    g.fillStyle = 'rgb(255 168 76 / .8)'; g.strokeStyle = 'rgb(255 168 76 / .8)';
    g.fill(new Path2D('M15 14 38 28a48 48 0 0 1 24 0L85 14c5 14 5 26 3 36 0 24-17 38-38 38S12 74 12 50c-2-10-2-22 3-36Z'));
    g.globalCompositeOperation = 'destination-out'; g.fillStyle = '#000';
    for (const x of [34, 66]) { g.beginPath(); g.ellipse(x, 53, 5.5, 7.500, 0, 0, 7); g.fill(); }
    g.globalCompositeOperation = 'source-over'; g.fillStyle = '#ffe9d2';
    g.fill(new Path2D('M43 65h14l-7 9Z'));
  }
};

function read(draw: Draw) {
  const K = 4, c = document.createElement('canvas');
  c.width = c.height = N * K;
  const g = c.getContext('2d', { willReadFrequently: true })!;
  g.scale((N * K) / 100, (N * K) / 100);
  draw(g);
  const px = g.getImageData(0, 0, N * K, N * K).data;
  const h = new Float32Array(N * N), rgb = new Float32Array(N * N * 3);
  const col = new THREE.Color();
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let a = 0, r = 0, gg = 0, b = 0;
    for (let j = 0; j < K; j++) for (let i = 0; i < K; i++) {
      const o = ((y * K + j) * N * K + x * K + i) * 4, al = px[o + 3];
      a += al; r += px[o] * al; gg += px[o + 1] * al; b += px[o + 2] * al;
    }
    const k = y * N + x;
    h[k] = a / (K * K * 255);
    if (a) col.setRGB(r / a / 255, gg / a / 255, b / a / 255, THREE.SRGBColorSpace).toArray(rgb, k * 3);
  }
  return { h, rgb };
}

function studio(renderer: THREE.WebGLRenderer) {
  const s = new THREE.Scene();
  for (const [w, h, x, y, z, p] of [[8, 4, 2, 8, 4, 8], [2.5, 9, -8, 2, 4, 8], [3, 3, -3, 5, 9, 1.6], [2, 8, 8, -1, 2, 4]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(0xf0f4ff).multiplyScalar(p), side: THREE.DoubleSide }));
    m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m);
  }
  const gen = new THREE.PMREMGenerator(renderer), tex = gen.fromScene(s, 0.04).texture;
  gen.dispose();
  return tex;
}

export function createPins(canvas: HTMLCanvasElement) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  const scene = new THREE.Scene();
  scene.environment = studio(renderer);
  const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 50);
  camera.position.set(0, 0, 11.6);
  const key = new THREE.DirectionalLight(0xffffff, 3.4);
  key.position.set(-4, 6, 6);
  scene.add(key);
  const board = new THREE.Group();
  scene.add(board);

  const maps = Object.fromEntries(Object.entries(MARKS).map(([k, d]) => [k, read(d)]));
  const geo = new THREE.CapsuleGeometry(0.041, 1, 4, 9);
  geo.rotateX(Math.PI / 2);
  geo.translate(0, 0, -0.5);
  const mesh = new THREE.InstancedMesh(geo, new THREE.MeshStandardMaterial({ metalness: 0.62, roughness: 0.34 }), N * N);
  mesh.frustumCulled = false;
  board.add(mesh);

  const steel = new THREE.Color(0x8d959f);
  const z = new Float32Array(N * N), v = new Float32Array(N * N), rgb = new Float32Array(N * N * 3);
  for (let i = 0; i < N * N; i++) steel.toArray(rgb, i * 3);
  const mat = new THREE.Matrix4(), col = new THREE.Color();
  const ray = new THREE.Raycaster(), plane = new THREE.Plane(), hit = new THREE.Vector3(), ndc = new THREE.Vector2();
  const press = { x: 99, y: 99, on: false }, look = { x: 0, y: 0, tx: 0, ty: 0 };
  let goal = maps.pagaae, since = 0, clock = 0;

  /** Um passo de mola por pino; a onda sai do centro. */
  function step(dt: number, jump = false) {
    clock += dt;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const i = y * N + x, px = x * STEP - HALF, py = HALF - y * STEP;
      const late = jump || clock - since > Math.hypot(px, py) * 0.16;
      let to = late ? goal.h[i] * 0.85 : -1;
      if (late) {
        if (press.on) { const d = (px - press.x) ** 2 + (py - press.y) ** 2; to += Math.exp(-d / 0.16) * (goal.h[i] > 0.3 ? -0.55 : 0.6); }
        else if (!jump) to += Math.sin(clock * 1.1 + px * 1.6 + py) * 0.018;
        if (jump) z[i] = to;
        else { v[i] += ((to - z[i]) * 90 - v[i] * 13) * dt; z[i] += v[i] * dt; }
        const k = jump ? 1 : Math.min(1, dt * 7), lit = goal.h[i] > 0.2;
        for (let c = 0; c < 3; c++) {
          const t = lit ? goal.rgb[i * 3 + c] : c === 0 ? steel.r : c === 1 ? steel.g : steel.b;
          rgb[i * 3 + c] += (t - rgb[i * 3 + c]) * k;
        }
      }
      mesh.setMatrixAt(i, mat.makeTranslation(px, py, z[i]));
      mesh.setColorAt(i, col.fromArray(rgb, i * 3));
    }
    mesh.instanceMatrix.needsUpdate = true;
    mesh.instanceColor!.needsUpdate = true;
    look.x += (look.tx - look.x) * 0.06;
    look.y += (look.ty - look.y) * 0.06;
    board.rotation.set(-0.3 + look.y * 0.16, -0.46 + look.x * 0.26, 0.05);
    renderer.render(scene, camera);
  }

  return {
    step,
    show(id: string) { goal = maps[id]; since = clock; },
    look(x: number, y: number) { look.tx = x; look.ty = y; },
    /** Empurra os pinos sob o ponteiro (coordenadas de -1 a 1 dentro do quadro). */
    press(x: number, y: number, on: boolean) {
      press.on = on;
      if (!on) return;
      ray.setFromCamera(ndc.set(x, y), camera);
      board.updateMatrixWorld();
      plane.setFromNormalAndCoplanarPoint(hit.set(0, 0, 1).transformDirection(board.matrixWorld), new THREE.Vector3(0, 0, 0.4).applyMatrix4(board.matrixWorld));
      if (ray.ray.intersectPlane(plane, hit)) { board.worldToLocal(hit); press.x = hit.x; press.y = hit.y; }
    },
    resize() {
      const { clientWidth: w, clientHeight: h } = canvas;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    },
    dispose() { geo.dispose(); scene.environment?.dispose(); renderer.dispose(); }
  };
}
