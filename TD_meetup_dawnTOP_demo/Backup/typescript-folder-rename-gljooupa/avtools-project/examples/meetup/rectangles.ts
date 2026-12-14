import type { OnCook, Setup } from '@avtools/native-webgpu/td-chop';

let rates: number[] = [];
let phases: number[] = [];

export const setup: Setup = (host) => {
  const count = host.outputs.sampleCount;
  rates = Array.from({ length: count * 2 }, () => 0.7 + Math.random() * 2);
  phases = Array.from(rates, () => Math.random() * 2 * Math.PI);
};

export const onCook: OnCook = ({ outputs }, { time }) => {
  const count = outputs.sampleCount;
  for (let i = 0; i < count; i++) {
    const angle = time * 0.5 + i * 2 * Math.PI / count;
    outputs.set('x', 1.28 * Math.cos(angle), i);
    outputs.set('y', 0.68 * Math.sin(angle), i);
    outputs.set('width', 0.47 + 0.17 * Math.sin(time * rates[i] + phases[i]), i);
    outputs.set('height', 0.35 + 0.13 * Math.sin(time * rates[i + count] + phases[i + count]), i);
  }
};
