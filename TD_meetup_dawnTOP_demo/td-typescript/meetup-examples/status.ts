// TOP • Current Status. Pulse Next on the Controls page to advance the slide.
import * as THREE from 'three/webgpu';
import { lightTargetDirection, mix, normalFlat, positionLocal, sin, uniform, vec3 } from 'three/tsl';
import type { Draw, OnPulse, Setup } from '@avtools/native-webgpu/td-sketch';

export const parameters = {
  Next: { type: 'pulse', label: 'Next line' },
  Duration: { type: 'float', label: 'Reveal time (s)', default: 1.2, min: 0.1, max: 5, clamp: true },
  Lightangle: { type: 'float', label: 'Light angle (deg)', default: 35, min: -85, max: 85, clamp: true },
  Tonea: { type: 'rgb', label: 'Tone A', default: [0.58, 0.47, 1] },
  Toneb: { type: 'rgb', label: 'Tone B', default: [0.25, 1, 0.85] },
  Background: { type: 'rgb', label: 'Background', default: [0, 0, 0] },
} as const;

// Positions are in 1280 × 720 slide coordinates. The first line stays visible.
const lines = [
  { text: 'Current Status', x: 88, y: 66, w: 768, h: 134, size: 90 },
  { text: '"alpha" release - vibecoded PoC', x: 88, y: 250, w: 1104, h: 90, size: 54 },
  { text: 'performance ok, needs js api polish', x: 88, y: 390, w: 1104, h: 90, size: 54 },
  { text: 'texture i/o needs improvement', x: 88, y: 530, w: 1104, h: 90, size: 54 },
];

let current = 0;
const progress = lines.map(() => 1);
export const onPulse: OnPulse<typeof parameters> = (name) => {
  if (name !== 'Next') return;
  current = (current + 1) % lines.length;
  if (current > 0) progress[current] = 0;
};

const clock = uniform(0);
const toneA = uniform(new THREE.Color());
const toneB = uniform(new THREE.Color());
const strips: THREE.Mesh<THREE.PlaneGeometry, THREE.MeshStandardNodeMaterial>[] = [];
const scene = new THREE.Scene();
const key = new THREE.DirectionalLight(0xffffff, 2.1);
const background = new THREE.Color(0);
const camera = new THREE.OrthographicCamera(0, 1280, 720, 0, 1, 2000);
let renderer: THREE.WebGPURenderer;

// Only the letters and bullets reflect light. The rest of each plane is transparent.
function makeFoil(map: THREE.CanvasTexture) {
  const x = positionLocal.x;
  const y = positionLocal.y;
  const phase = x.mul(0.011).add(y.mul(0.016)).sub(clock.mul(1.65));
  const ripple = x.mul(0.019).sub(y.mul(0.008)).add(clock.mul(1.12));
  const wave = sin(phase).mul(6).add(sin(ripple).mul(2));
  const depth = sin(phase).mul(30).add(sin(ripple).mul(8));

  // Three computes normalFlat from the actual displaced triangle in view space.
  // The same directional light drives both the color change and the highlight.
  const incidence = normalFlat.dot(lightTargetDirection(key));
  // Near grazing angles show A. Surfaces facing the light show B.
  const foil = mix(toneA, toneB, incidence.smoothstep(0.56, 0.86));

  const material = new THREE.MeshStandardNodeMaterial();
  material.positionNode = positionLocal.add(vec3(wave.mul(0.26), wave, depth));
  material.normalNode = normalFlat;
  material.transparent = true;
  material.depthWrite = false;
  material.alphaMap = map;
  material.colorNode = foil;
  material.roughness = 0.3;
  material.metalness = 0.32;
  material.emissiveNode = foil.mul(0.39);
  return material;
}

export const setup: Setup<typeof parameters> = async (p) => {
  renderer = new THREE.WebGPURenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  await renderer.init();
  camera.position.z = 800;
  scene.background = background;

  // Rasterize all labels once with the TOP's Skia canvas.
  const ctx = p.drawingContext;
  ctx.fillStyle = 'black';
  ctx.fillRect(0, 0, 1280, 720);
  ctx.fillStyle = 'white';
  ctx.textBaseline = 'middle';
  lines.forEach(({ text, x, y, h, size }, i) => {
    ctx.font = 'bold ' + size + 'px Helvetica Neue';
    const middle = y + h / 2;
    if (i > 0) {
      ctx.beginPath();
      ctx.arc(x + 40, middle, 10, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillText(text, x + (i === 0 ? 35 : 70), middle);
  });

  const map = new THREE.CanvasTexture(p.canvas as unknown as HTMLCanvasElement);
  map.generateMipmaps = false;
  map.minFilter = THREE.LinearFilter;
  for (const { x, y, w, h } of lines) {
    const plane = new THREE.PlaneGeometry(w, h, Math.ceil(w / 4), Math.ceil(h / 3));
    plane.translate(x + w / 2, 720 - y - h / 2, 0);
    // Each rectangle samples just its own label in the shared canvas.
    const { position, uv } = plane.attributes;
    for (let j = 0; j < position.count; j++) {
      uv.setXY(j, position.getX(j) / 1280, position.getY(j) / 720);
    }
    const strip = new THREE.Mesh(plane, makeFoil(map));
    strips.push(strip);
    scene.add(strip);
  }
  key.position.set(0, 0, 1);
  scene.add(key, new THREE.AmbientLight(0xe1e6ff, 0.8));
  await renderer.compileAsync(scene, camera);
};

export const draw: Draw<typeof parameters> = (_p, { deltaSeconds, params }) => {
  clock.value += deltaSeconds;
  // Tilt the key along the main wave direction. Zero points straight at the slide.
  const angle = THREE.MathUtils.degToRad(params.Lightangle);
  key.position.set(0.6 * Math.sin(angle), 0.8 * Math.sin(angle), Math.cos(angle));
  toneA.value.setRGB(...params.Tonea, THREE.SRGBColorSpace);
  background.setRGB(...params.Background, THREE.SRGBColorSpace);
  toneB.value.setRGB(...params.Toneb, THREE.SRGBColorSpace);

  // Each line finishes its own slide and fade even if you advance quickly.
  strips.forEach((strip, i) => {
    strip.visible = i <= current;
    if (!strip.visible) return;
    const t = progress[i] = Math.min(1, progress[i] + deltaSeconds / params.Duration);
    const eased = t * t * (3 - 2 * t);
    strip.position.x = -84 * (1 - eased);
    strip.material.opacity = eased;
  });
  renderer.render(scene, camera);
};
