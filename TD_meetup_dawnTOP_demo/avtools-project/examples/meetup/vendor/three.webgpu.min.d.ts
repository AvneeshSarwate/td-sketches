// Three r178 declarations for the WebGPU surface used by this example.
export const UnsignedByteType: number;

export class BoxGeometry {
  dispose(): void;
}

export class MeshNormalMaterial {
  dispose(): void;
}

export class Mesh {
  constructor(geometry: BoxGeometry, material: MeshNormalMaterial);
  geometry: BoxGeometry;
  material: MeshNormalMaterial;
  rotation: { set(x: number, y: number, z: number): void };
}

export class PerspectiveCamera {
  constructor(fov: number, aspect: number, near: number, far: number);
  position: { z: number };
}

export class Scene {
  add(mesh: Mesh): void;
}

export class WebGPURenderer {
  constructor(options: {
    canvas: { width: number; height: number; style: object };
    context: { configure(configuration: GPUCanvasConfiguration): void; getCurrentTexture(): GPUTexture };
    device: GPUDevice;
    outputType: number;
    antialias: boolean;
    alpha: boolean;
    trackTimestamp: boolean;
  });
  init(): Promise<void>;
  render(scene: Scene, camera: PerspectiveCamera): void;
  dispose(): void;
}
