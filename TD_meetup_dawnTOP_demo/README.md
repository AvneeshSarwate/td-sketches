# TouchDesigner meetup demos

Open `Meetup-Demos.toe` in TouchDesigner and `td-typescript/` in your editor.
Each file in `meetup-examples/` is a complete entry for **one** operator.
TOPs output images. CHOPs output numbers. The webcam demo uses one of each.

| Component | File under `td-typescript/meetup-examples/` | Try it |
| --- | --- | --- |
| p5_parameters | [TOP/circle.ts](td-typescript/meetup-examples/TOP/circle.ts) | Change Speed and Color on the TOP’s Controls page. Uncomment Size and save to add a slider. |
| three_webgpu | [TOP/three.ts](td-typescript/meetup-examples/TOP/three.ts) | Change the cube’s rotation speed. The renderer’s canvas becomes the TOP image. |
| osc_midi | [TOP/osc-midi.ts](td-typescript/meetup-examples/TOP/osc-midi.ts) | Move the OSC slider for x and the MIDI slider for y. |
| webcam_instances | [CHOP/rectangles.ts](td-typescript/meetup-examples/CHOP/rectangles.ts) | Each sample drives one rectangle. Press Reset on cpp_motion for new width and height rhythms. |
| webcam_instances | [TOP/webcam.ts](td-typescript/meetup-examples/TOP/webcam.ts) | The Render TOP already has the textured instances. This sketch draws its first input across the output. |

## Before the talk

- If dependencies are missing, run `npm ci` inside `td-typescript/` for Three.js. Run `npm run check` there to typecheck all sketches.
- For OSC, send `/x` to `127.0.0.1` on port `19437`. For MIDI, map device 1 to `IAC Driver Bus 1` in TD’s MIDI Device Mapper. If you use another bus, change `midiSource` in the sketch to match. MIDI Out sends channel 1, CC 1 with One Based Index off.
- Select an available camera in webcam_instances. The Geometry COMP reads `x y width height` from cpp_motion for translation and scale.

## Make another sketch

Copy one file from `builtin-examples/TOP/` or `builtin-examples/CHOP/` into the matching meetup folder.
Select it on **Build → TypeScript File** on the corresponding CPlusPlus operator.
The standalone cplusplus1 TOP uses [TOP/background.ts](td-typescript/builtin-examples/TOP/background.ts).
With Automatic Builds and Automatic Reload enabled, saving a file restarts its sketch.
If the image looks unchanged, check the operator’s Info DAT for build diagnostics.

[Built-in example catalog and API guide](td-typescript/README.md#example-catalog) · [Plugin setup](Plugins/README.md)
