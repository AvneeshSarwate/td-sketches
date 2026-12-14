import { BoxGeometry, Mesh, MeshNormalMaterial, PerspectiveCamera, Scene, UnsignedByteType, WebGPURenderer } from './vendor/three.webgpu.min.js';
import type { Draw, Setup } from '@avtools/native-webgpu/td-sketch';

let scene: Scene;
let camera: PerspectiveCamera;
let cube: Mesh;
let renderer: WebGPURenderer;
let texture: GPUTexture;

export const setup: Setup = async (p, host) => {
  // Adapt Three's canvas output to a texture owned by the TOP's Dawn device.
  Object.assign(globalThis, { self: {
    requestAnimationFrame: globalThis.requestAnimationFrame,
    cancelAnimationFrame: globalThis.cancelAnimationFrame,
  } });
  const canvas = { width: p.width, height: p.height, style: {}, addEventListener() {}, removeEventListener() {} };
  const context = {
    configure({ format, usage }: GPUCanvasConfiguration) {
      texture = host.device.createTexture({
        size: [p.width, p.height], format,
        usage: usage! | GPUTextureUsage.TEXTURE_BINDING,
      });
    },
    getCurrentTexture: () => texture,
  };
  renderer = new WebGPURenderer({
    canvas, context, device: host.device, outputType: UnsignedByteType,
    antialias: false, alpha: false, trackTimestamp: false,
  });
  await renderer.init();
  scene = new Scene();
  camera = new PerspectiveCamera(40, p.width / p.height, 0.1, 100);
  camera.position.z = 4;
  cube = new Mesh(new BoxGeometry(), new MeshNormalMaterial());
  scene.add(cube);
  host.onDispose(() => { cube.geometry.dispose(); cube.material.dispose(); renderer.dispose(); });
};

export const draw: Draw = (p, frame) => {
  cube.rotation.set(frame.time * 0.7, frame.time, 0);
  renderer.render(scene, camera);
  p.image({ texture }, 0, 0, frame.width, frame.height);
};
