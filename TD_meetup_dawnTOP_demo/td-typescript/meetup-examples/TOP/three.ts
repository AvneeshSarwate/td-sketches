// TOP • A spinning cube using the WebGPU build from the three npm package.
import {
  BoxGeometry,
  Mesh,
  MeshNormalMaterial,
  PerspectiveCamera,
  Scene,
  WebGPURenderer,
} from 'three/webgpu';

// TD calls setup on load. The plugin supplies a window sized to the TOP.
export async function setup() {
  const width = window.innerWidth;
  const height = window.innerHeight;
  const scene = new Scene();
  const camera = new PerspectiveCamera(40, width / height, 0.1, 100);
  camera.position.z = 4;

  // Normal colors show which way each face points, so no lights are needed.
  const cube = new Mesh(new BoxGeometry(), new MeshNormalMaterial());
  scene.add(cube);

  const renderer = new WebGPURenderer();
  renderer.setSize(width, height);

  // The plugin presents this WebGPU canvas as the TOP output.
  document.body.appendChild(renderer.domElement);

  // Three runs this callback for each frame. Convert milliseconds to seconds.
  await renderer.setAnimationLoop((milliseconds) => {
    const time = milliseconds / 1000;
    cube.rotation.set(time * 0.7, time, 0);
    renderer.render(scene, camera);
  });
}
