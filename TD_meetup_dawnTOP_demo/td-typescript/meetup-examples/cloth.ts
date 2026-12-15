// TOP • Three.js WebGPU cloth. Requires npm install three@0.187.0 in td-typescript.
// Adapted from https://github.com/mrdoob/three.js/blob/master/examples/webgpu_compute_cloth.html
// Three.js authors, MIT license reproduced below.
import * as THREE from 'three/webgpu';
import {
  Fn, If, Loop, Return, attribute, cross, instanceIndex, instancedArray,
  select, transformNormalToView, triNoise3D, uniform, color, screenUV, mix,
} from 'three/tsl';
import type { Draw, Setup } from '@avtools/native-webgpu/td-sketch';
import type { ParameterDefinitions } from '@avtools/native-webgpu/td-parameters';

// These appear on the TOP's Controls page in place of the browser inspector.
export const parameters = {
  Wind: { type: 'float', default: 1, min: 0, max: 5, clamp: true },
  Stiffness: { type: 'float', default: 0.2, min: 0.1, max: 0.5, clamp: true },
  Sphere: { type: 'toggle', default: true },
  Wireframe: { type: 'toggle', default: false },
  Color: { type: 'rgb', default: [0.125, 0.32, 0.72] },
  Sheen: { type: 'float', default: 1, min: 0, max: 1, clamp: true },
  Roughness: { type: 'float', default: 0.65, min: 0, max: 1, clamp: true },
  Angle: { type: 'float', label: 'Camera Angle', default: -38, min: -180, max: 180 },
} as const satisfies ParameterDefinitions;

// Make a horizontal sheet. Pin every fifth point along the back edge.
// Gravity will pull the free edge down as soon as the simulation starts.
const segments = 30;
const stride = segments + 1;
const count = stride * stride;
const id = (x: number, y: number) => y * stride + x;
const radius = 0.15;

function makeCloth() {
  const points = new Float32Array(count * 3);
  const neighbors = Array.from({ length: count }, (): number[] => []);
  const ends: number[] = [];
  const lengths: number[] = [];

  function connect(a: number, b: number, diagonal = false) {
    const spring = lengths.length;
    neighbors[a].push(spring);
    neighbors[b].push(spring);
    ends.push(a, b);
    lengths.push((diagonal ? Math.SQRT2 : 1) / segments);
  }

  for (let y = 0; y <= segments; y++) {
    for (let x = 0; x <= segments; x++) {
      const i = id(x, y);
      points.set([x / segments - 0.5, 0.5, y / segments], i * 3);
      if (x > 0) connect(i, i - 1);
      if (y > 0) connect(i, i - stride);
      if (x > 0 && y > 0) connect(i, i - stride - 1, true);
      if (x < segments && y > 0) connect(i, i - stride + 1, true);
    }
  }

  // Store each point's spring IDs together, so a GPU thread can find its neighbors.
  const ranges = new Uint32Array(count * 2);
  const ids: number[] = [];
  neighbors.forEach((springs, i) => {
    const pinned = i < stride && i % 5 === 0;
    ranges.set([ids.length, pinned ? 0 : springs.length], i * 2);
    if (!pinned) ids.push(...springs);
  });

  const position = instancedArray(points, 'vec3');
  const velocity = instancedArray(count, 'vec3');
  const range = instancedArray(ranges, 'uvec2');
  const springIDs = instancedArray(new Uint32Array(ids), 'uint');
  const endpoints = instancedArray(new Uint32Array(ends), 'uvec2');
  const rest = instancedArray(new Float32Array(lengths), 'float');
  const forces = instancedArray(lengths.length, 'vec3');

  const wind = uniform(1);
  const stiffness = uniform(0.2);
  const center = uniform(new THREE.Vector3());
  const collisionRadius = uniform(radius);
  const clock = uniform(0);

  // Pass 1 runs once per spring. Stretch pulls its two ends together.
  const springs = Fn(() => {
    const pair = endpoints.element(instanceIndex);
    const delta = position.element(pair.y).sub(position.element(pair.x)).toVar();
    const distance = delta.length().max(0.000001);
    const pull = distance.sub(rest.element(instanceIndex)).mul(stiffness).mul(0.5);
    forces.element(instanceIndex).assign(delta.mul(pull).div(distance));
  })().compute(lengths.length);

  // Pass 2 runs once per point. Sum the pulls, then apply gravity, wind and contact.
  const move = Fn(() => {
    const span = range.element(instanceIndex).toVar();
    If(span.y.equal(0), () => { Return(); });
    const pos = position.element(instanceIndex).toVar();
    const v = velocity.element(instanceIndex).mul(0.99).toVar();
    Loop({ start: span.x, end: span.x.add(span.y), type: 'uint', condition: '<' }, ({ i }) => {
      const spring = springIDs.element(i);
      const sign = select(endpoints.element(spring).x.equal(instanceIndex), 1, -1);
      v.addAssign(forces.element(spring).mul(sign));
    });
    v.y.subAssign(0.00005);
    v.z.subAssign(triNoise3D(pos, 1, clock).sub(0.2).mul(wind).mul(0.0001));

    const offset = pos.add(v).sub(center).toVar();
    const distance = offset.length().max(0.000001);
    const overlap = collisionRadius.sub(distance).max(0);
    v.addAssign(offset.mul(overlap).div(distance));
    velocity.element(instanceIndex).assign(v);
    position.element(instanceIndex).addAssign(v);
  })().compute(count);

  // Each visible vertex sits between four simulation points. Their slopes give
  // us a normal for lighting the folds without copying positions back to JS.
  const geometry = new THREE.PlaneGeometry(1, 1, segments - 1, segments - 1);
  const corners: number[] = [];
  for (let y = 0; y < segments; y++) {
    for (let x = 0; x < segments; x++) {
      const i = id(x, y);
      corners.push(i, i + 1, i + stride, i + stride + 1);
    }
  }
  geometry.setAttribute('corners', new THREE.Uint32BufferAttribute(corners, 4));
  const material = new THREE.MeshPhysicalNodeMaterial({
    side: THREE.DoubleSide, transparent: true, opacity: 0.85,
    sheenColor: 0xffffff, sheenRoughness: 0.5,
  });
  const c = attribute('corners', 'uvec4');
  const a = position.element(c.x);
  const b = position.element(c.y);
  const d = position.element(c.z);
  const e = position.element(c.w);
  material.positionNode = a.add(b).add(d).add(e).mul(0.25);
  const across = b.add(e).sub(a.add(d));
  const down = d.add(e).sub(a.add(b));
  material.normalNode = transformNormalToView(cross(down, across).normalize()).toVarying();
  const mesh = new THREE.Mesh(geometry, material);
  mesh.frustumCulled = false;
  return { mesh, material, springs, move, wind, stiffness, center, collisionRadius, clock };
}

let renderer: THREE.WebGPURenderer;
let scene: THREE.Scene;
let camera: THREE.PerspectiveCamera;
let cloth: ReturnType<typeof makeCloth>;
let sphere: THREE.Mesh;
let elapsed = 0;
let remainder = 0;

export const setup: Setup<typeof parameters> = async () => {
  renderer = new THREE.WebGPURenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.NeutralToneMapping;
  await renderer.init();

  camera = new THREE.PerspectiveCamera(40, window.innerWidth / window.innerHeight, 0.01, 10);
  scene = new THREE.Scene();
  // Studio lighting replaces the browser demo's downloaded HDR panorama.
  scene.backgroundNode = mix(color(0x151c32), color(0xa4b5c8), screenUV.y);
  const key = new THREE.DirectionalLight(0xfff1da, 2.6);
  key.position.set(-2, 3, -2);
  const rim = new THREE.DirectionalLight(0x90bbff, 3);
  rim.position.set(2, 1, 2);
  scene.add(key, rim, new THREE.HemisphereLight(0xf2f7ff, 0x797693, 1.1));

  cloth = makeCloth();
  sphere = new THREE.Mesh(
    new THREE.IcosahedronGeometry(radius * 0.95, 4),
    new THREE.MeshStandardNodeMaterial({ color: 0xe8e5dc, roughness: 0.28 }),
  );
  scene.add(cloth.mesh, sphere);
  // Let WebGPU prepare render pipelines asynchronously during setup.
  await renderer.compileAsync(scene, camera);
};

export const draw: Draw<typeof parameters> = (_p, { params, deltaSeconds }) => {
  const angle = params.Angle * Math.PI / 180;
  camera.position.set(2.15 * Math.sin(angle), -0.08, -2.15 * Math.cos(angle));
  camera.lookAt(0, -0.06, 0);
  sphere.visible = params.Sphere;
  cloth.collisionRadius.value = sphere.visible ? radius : 0;
  cloth.wind.value = params.Wind;
  cloth.stiffness.value = params.Stiffness;
  cloth.material.wireframe = params.Wireframe;
  cloth.material.color.setRGB(...params.Color, THREE.SRGBColorSpace);
  cloth.material.sheen = params.Sheen;
  cloth.material.roughness = params.Roughness;

  // TD drives the frame loop. Use 360 fixed simulation steps per second and
  // cap catch-up after a pause. Both compute passes stay on the render device.
  const step = 1 / 360;
  remainder += Math.min(deltaSeconds, 1 / 30);
  while (remainder >= step) {
    remainder -= step;
    elapsed += step;
    sphere.position.set(0.1 * Math.sin(2.1 * elapsed), 0, Math.sin(0.8 * elapsed));
    cloth.center.value.copy(sphere.position);
    cloth.clock.value = elapsed;
    renderer.compute(cloth.springs);
    renderer.compute(cloth.move);
  }
  renderer.render(scene, camera);
};

/*
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

*/
