import type { Draw } from '@avtools/native-webgpu/td-sketch';
import type { ParameterDefinitions } from '@avtools/native-webgpu/td-parameters';

export const parameters = {
  Speed: { type: 'float', default: 1.5, min: 0, max: 5 },
  Radius: { type: 'float', default: 85, min: 0, max: 115 },
  Color: { type: 'rgb', default: [0.3, 0.95, 0.75] },
  // Size: { type: 'float', default: 64, min: 10, max: 100 },
} as const satisfies ParameterDefinitions;

export const draw: Draw<typeof parameters> = (p, frame) => {
  const { Speed, Radius, Color } = frame.params;
  const size = (frame.params as { Size?: number }).Size ?? 64;
  const angle = frame.time * Speed;
  p.background(18);
  p.noStroke();
  p.fill(Color[0] * 255, Color[1] * 255, Color[2] * 255);
  p.circle(frame.width / 2 + Math.cos(angle) * Radius,
    frame.height / 2 + Math.sin(angle) * Radius, size);
};
