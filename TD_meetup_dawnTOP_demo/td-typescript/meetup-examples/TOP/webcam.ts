// TOP • Wire a Render TOP into the first input. Any image TOP works here.
import type { Draw } from '@avtools/native-webgpu/td-sketch';

// TD already rendered the textured rectangles. This pass just displays that texture.
export const draw: Draw = (p, frame) => {
  p.background(18);

  // Inputs count from zero. With no wire attached, leave the dark background.
  const render = frame.top(0);
  if (render) p.image(render, 0, 0, frame.width, frame.height);
};
