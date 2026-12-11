import type { Draw, Setup } from '@avtools/native-webgpu/td-sketch';
import type { ParameterDefinitions } from '@avtools/native-webgpu/td-parameters';

export const parameters = {
  Controller: { type: 'midiInput', label: 'MIDI Source', page: 'MIDI' },
} as const satisfies ParameterDefinitions;

let x = 0.5;
let y = 0.5;

export const setup: Setup<typeof parameters> = async (_p, host) => {
  const osc = await host.osc.open({ address: '127.0.0.1', port: 19437 });
  osc.onMessage(({ address, args }) => {
    const value = args[0];
    if (address === '/x' && value && 'value' in value && typeof value.value === 'number') {
      x = Math.max(0, Math.min(1, value.value));
    }
  });
  host.midi.bindInput('Controller', { rawCC: true }).on('cc', ({ controller, value }) => {
    if (controller === 1) y = value / 127;
  });
};

export const draw: Draw<typeof parameters> = (p, { width, height }) => {
  p.background(18);
  p.noStroke();
  p.fill(255, 163, 85);
  p.circle(35 + x * (width - 70), 35 + y * (height - 70), 62);
};
