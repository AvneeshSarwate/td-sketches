// TOP • Send notes on any channel of IAC Driver Bus 2.
import type { Draw, Setup } from '@avtools/native-webgpu/td-sketch';
import type { ParameterDefinitions } from '@avtools/native-webgpu/td-parameters';

// MIDI note numbers with middle C = 60. Swap the endpoints to invert pitch.
export const parameters = {
  Bottomnote: { type: 'int', label: 'Bottom Note', default: 36, min: 0, max: 127, clamp: true }, // C2
  Topnote: { type: 'int', label: 'Top Note', default: 84, min: 0, max: 127, clamp: true }, // C6
} as const satisfies ParameterDefinitions;

const bus = 'IAC Driver Bus 2';
const lifetime = 3; // seconds
const sparks: Spark[] = [];

type Spark = {
  born: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  gravity: number;
  diameter: number;
  gold: boolean;
};

function burst(note: number, velocity: number, bottom: number, top: number) {
  const born = performance.now();
  const hit = velocity / 127;

  // Clamp out-of-range notes to the nearest endpoint. Equal endpoints center every burst.
  const pitch = top === bottom ? 0.5 : Math.max(0, Math.min(1, (note - bottom) / (top - bottom)));
  // Screen Y runs down. Leave room above the launch point for the arcs.
  const x = 0.1 + Math.random() * 0.8;
  const y = 0.9 - 0.7 * pitch;

  // Scale speed and gravity together. Loud notes travel farther in the same time.
  const launch = 0.15 + 0.45 * hit;
  for (let i = 0; i < 8; i++) {
    const angle = (Math.random() * 2 - 1) * 63 * Math.PI / 180;
    const speed = launch * (0.5 + Math.random() * 0.7);
    sparks.push({
      born, x, y,
      vx: Math.sin(angle) * speed,
      vy: -Math.cos(angle) * speed,
      gravity: 2 * launch,
      diameter: (0.01 + 0.035 * hit) * (0.8 + Math.random() * 0.4),
      gold: velocity >= 90,
    });
  }
}

export const setup: Setup<typeof parameters> = async (_p, host) => {
  // The plugin receives MIDI directly. No MIDI In CHOP or Device Mapper needed.
  const port = host.midi.listInputs().find(input => input.name === bus);
  if (!port) throw new Error('Enable ' + bus + ' in Audio MIDI Setup, then reset the TOP.');

  const midi = await host.midi.openInput(port.id);
  midi.on('noteOn', ({ note, velocity }) => {
    burst(note, velocity, host.params.Bottomnote, host.params.Topnote);
  });
  host.onDispose(() => midi.close());
};

export const draw: Draw<typeof parameters> = (p, { width, height }) => {
  p.background(8, 10, 28);
  p.noStroke();
  const now = performance.now();

  // Draw each arc from its age so the motion stays the same at different frame rates.
  for (let i = sparks.length - 1; i >= 0; i--) {
    const s = sparks[i];
    const t = (now - s.born) / 1000;
    if (t >= lifetime) {
      sparks.splice(i, 1);
      continue;
    }

    const alpha = 255 * (1 - t / lifetime);
    if (s.gold) p.fill(255, 210, 140, alpha);
    else p.fill(190, 205, 255, alpha);

    // Use height for both axes of motion to keep the fan shape on wide TOPs.
    const x = s.x * width + s.vx * t * height;
    const y = (s.y + s.vy * t + 0.5 * s.gravity * t * t) * height;
    p.circle(x, y, s.diameter * height);
  }
};
