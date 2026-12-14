// CHOP • Set Output Channels to "x y width height" and Output Samples to 10.
// In the Geometry COMP, map x/y to Translate X/Y and width/height to Scale X/Y.
import type { OnCook, Setup } from '@avtools/native-webgpu/td-chop';

const fullTurn = 2 * Math.PI;

// Each oscillator starts at a different point and runs at its own speed.
function oscillator() {
  const rate = 0.7 + Math.random() * 2;
  const phase = Math.random() * fullTurn;
  return (time: number) => Math.sin(time * rate + phase);
}

function rectangle() {
  return { width: oscillator(), height: oscillator() };
}

let rectangles: ReturnType<typeof rectangle>[] = [];

// Pick the random motion once per instance. Reset in TD to reroll it.
export const setup: Setup = ({ outputs }) => {
  rectangles = Array.from({ length: outputs.sampleCount }, rectangle);
};

// TD requests fresh channel values on each cook. Sample i drives instance i.
export const onCook: OnCook = ({ outputs }, { time }) => {
  for (let i = 0; i < outputs.sampleCount; i++) {
    const angle = time * 0.5 + (i / outputs.sampleCount) * fullTurn;
    outputs.set('x', 1.28 * Math.cos(angle), i);
    outputs.set('y', 0.68 * Math.sin(angle), i);

    // Add an oscillator if you increase Output Samples while the sketch is running.
    const motion = (rectangles[i] ??= rectangle());
    outputs.set('width', 0.47 + 0.17 * motion.width(time), i);
    outputs.set('height', 0.35 + 0.13 * motion.height(time), i);
  }
};
