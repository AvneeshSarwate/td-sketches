import type { Draw } from '@avtools/native-webgpu/td-sketch';

// TouchDesigner renders the CHOP-driven POP instances into the first TOP input.
export const draw: Draw = (p, frame) => {
  p.background(18);
  const render = frame.top(0);
  if (render) p.image(render, 0, 0, frame.width, frame.height);
};
