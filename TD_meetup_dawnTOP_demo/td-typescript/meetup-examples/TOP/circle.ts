// TOP • Open the Controls page on cpp_sketch. Try Speed, Radius and Color.
import type { Draw } from '@avtools/native-webgpu/td-sketch';
import type { ParameterDefinitions } from '@avtools/native-webgpu/td-parameters';

// TD creates a parameter for each key. Uncomment Size and save to add a slider.
export const parameters = {
  Speed: { type: 'float', default: 1.5, min: 0, max: 5 },
  Radius: { type: 'float', default: 85, min: 0, max: 115 },
  Color: { type: 'rgb', default: [0.3, 0.95, 0.75] },
  // Size: { type: 'float', default: 64, min: 10, max: 100 },
} as const satisfies ParameterDefinitions;

// TD supplies a p5 drawing surface and a fresh snapshot of the controls each frame.
export const draw: Draw<typeof parameters> = (p, frame) => {
  const { Speed, Radius, Color } = frame.params;
  const size = (frame.params as { Size?: number }).Size ?? 64;

  // Time is in seconds. Use the TOP resolution to center the orbit.
  const angle = frame.time * Speed;
  const x = frame.width / 2 + Math.cos(angle) * Radius;
  const y = frame.height / 2 + Math.sin(angle) * Radius;

  p.background(18);
  p.noStroke();

  // Convert TD’s 0–1 color components to p5’s 0–255 range.
  const [red, green, blue] = Color;
  p.fill(red * 255, green * 255, blue * 255);
  p.circle(x, y, size);
};
