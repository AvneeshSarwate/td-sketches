import { BoxGeometry, Mesh, MeshNormalMaterial, PerspectiveCamera, Scene, WebGPURenderer } from './vendor/three.webgpu.min.js';

export async function setup() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const scene = new Scene();
  const camera = new PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.z = 4;

  const cube = new Mesh(new BoxGeometry(), new MeshNormalMaterial());
  scene.add(cube);

  const renderer = new WebGPURenderer();
  renderer.setSize(width, height);
  document.body.appendChild(renderer.domElement);

  await renderer.setAnimationLoop((milliseconds) => {
    const time = milliseconds / 1000;
    cube.rotation.set(time * 0.7, time, 0);
    renderer.render(scene, camera);
  });
}
