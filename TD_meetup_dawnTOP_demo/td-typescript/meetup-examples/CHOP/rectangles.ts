// CHOP • Output Channels: x y width height
// Set Output Samples to the TD expression me.par.Gridx * me.par.Gridy.
// Geometry uses one sample per rectangle, with x/y for position and width/height for scale.
import { launch } from '@avtools/core-timing';
import type { OnCook, Setup } from '@avtools/native-webgpu/td-chop';
import type { ParameterDefinitions } from '@avtools/native-webgpu/td-parameters';

export const parameters = {
  Gridx: { type: 'int', label: 'Grid X', default: 6, min: 2, max: 100, clamp: true },
  Gridy: { type: 'int', label: 'Grid Y', default: 4, min: 2, max: 100, clamp: true },
  Rate: { type: 'float', label: 'Rate (events/sec)', default: 5, min: 0.5, max: 30, clamp: true },
  Sweeptime: { type: 'float', label: 'Sweep Time (sec)', default: 0.8, min: 0.05, max: 4, clamp: true },
} as const satisfies ParameterDefinitions;

// A signed direction points toward the edge that stays still.
const edges = [[-1, 0], [1, 0], [0, -1], [0, 1]] as const;
type Tile = {
  amount: number; // 1 = fully open, 0 = closed
  busy: boolean;
  dx: number;
  dy: number;
};
const tiles: Tile[] = [];

export const setup: Setup<typeof parameters> = (host) => {
  const clock = launch(async (timer) => {
    while (true) {
      await timer.waitSec(1 / host.params.Rate);

      const idle = tiles.slice(0, host.outputs.sampleCount).filter(tile => !tile.busy);
      if (!idle.length) continue;

      const tile = idle[Math.floor(Math.random() * idle.length)];
      tile.busy = true;
      [tile.dx, tile.dy] = edges[Math.floor(Math.random() * edges.length)];
      const duration = host.params.Sweeptime;
      const opening = tile.amount === 0;

      // A branch runs alongside the timer, so several tiles can move at once.
      timer.branch(async (sweep) => {
        while (sweep.progTime < duration) {
          const t = sweep.progTime / duration;
          const eased = t * t * (3 - 2 * t);
          tile.amount = opening ? eased : 1 - eased;
          await sweep.waitSec(1 / 60);
        }
        tile.amount = opening ? 1 : 0;
        tile.busy = false;
      });
    }
  });
  host.onDispose(() => clock.cancel());
};

export const onCook: OnCook<typeof parameters> = ({ outputs, params }) => {
  // TD changes the sample count when the grid changes. Keep existing tiles
  // so a resize doesn't interrupt their sweeps, and start new tiles open.
  while (tiles.length < outputs.sampleCount) {
    tiles.push({ amount: 1, busy: false, dx: 0, dy: 0 });
  }

  // The orthographic camera is 3.6 units wide and the render is 16:9.
  const w = 3.6 / params.Gridx;
  const h = (3.6 * 9 / 16) / params.Gridy;

  for (let i = 0; i < outputs.sampleCount; i++) {
    const x = (i % params.Gridx + 0.5 - params.Gridx / 2) * w;
    const y = (params.Gridy / 2 - Math.floor(i / params.Gridx) - 0.5) * h;
    const { amount, dx, dy } = tiles[i];

    // Move the center by half the lost size to keep the chosen edge fixed.
    outputs.set('x', x + dx * w * (1 - amount) / 2, i);
    outputs.set('y', y + dy * h * (1 - amount) / 2, i);
    outputs.set('width', dx ? w * amount : w, i);
    outputs.set('height', dy ? h * amount : h, i);
  }
};
