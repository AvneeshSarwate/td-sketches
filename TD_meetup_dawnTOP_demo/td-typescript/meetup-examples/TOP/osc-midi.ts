// TOP • In osc_midi, move the OSC slider horizontally and the MIDI slider to change y.
import type { Draw, Setup } from '@avtools/native-webgpu/td-sketch';

// Match the output device assigned to midi_out in TD’s MIDI Device Mapper.
const midiSource = 'IAC Driver Bus 1';

let x = 0.5;
let y = 0.5;

export const setup: Setup = async (_p, host) => {
  // The first slider feeds osc_out. Its channel name x becomes the OSC address /x.
  const osc = await host.osc.open({ address: '127.0.0.1', port: 19437 });
  osc.onMessage(({ address, args }) => {
    const value = args[0];
    if (address === '/x' && value && 'value' in value && typeof value.value === 'number') {
      x = Math.max(0, Math.min(1, value.value));
    }
  });

  // The second slider feeds midi_out. Listen on the same virtual MIDI bus.
  const port = host.midi.listInputs().find(({ name }) => name === midiSource);
  if (!port) {
    console.warn(`MIDI input unavailable: ${midiSource}`);
    return;
  }

  const midi = await host.midi.openInput(port.id);
  midi.on('cc', ({ channel, controller, value }) => {
    // TD sends ch1c1. JS counts channels from zero. CC values run from 0 to 127.
    if (channel === 0 && controller === 1) y = value / 127;
  });
};

export const draw: Draw = (p, { width, height }) => {
  p.background(18);
  p.noStroke();
  p.fill(255, 163, 85);

  // Keep the circle inside the TOP even at the ends of both sliders.
  p.circle(35 + x * (width - 70), 35 + y * (height - 70), 62);
};
