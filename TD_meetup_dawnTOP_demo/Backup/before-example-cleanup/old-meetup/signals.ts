import type { Draw, Setup } from '@avtools/native-webgpu/td-sketch';

const midiSource = 'IAC Driver Bus 1';

let x = 0.5;
let y = 0.5;

export const setup: Setup = async (_p, host) => {
  const osc = await host.osc.open({ address: '127.0.0.1', port: 19437 });
  osc.onMessage(({ address, args }) => {
    const value = args[0];
    if (address === '/x' && value && 'value' in value && typeof value.value === 'number') {
      x = Math.max(0, Math.min(1, value.value));
    }
  });
  const port = host.midi.listInputs().find(({ name }) => name === midiSource);
  if (!port) {
    console.warn(`MIDI input unavailable: ${midiSource}`);
    return;
  }
  const midi = await host.midi.openInput(port.id);
  midi.on('cc', ({ channel, controller, value }) => {
    if (channel === 0 && controller === 1) y = value / 127;
  });
};

export const draw: Draw = (p, { width, height }) => {
  p.background(18);
  p.noStroke();
  p.fill(255, 163, 85);
  p.circle(35 + x * (width - 70), 35 + y * (height - 70), 62);
};
