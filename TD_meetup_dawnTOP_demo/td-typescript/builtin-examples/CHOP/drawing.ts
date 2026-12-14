// CHOP • Set Output Channels to "shapes revision connected" and Output Samples to 1.
// Start the TD Canvas server on port 5177 and edit the main drawing in the browser.

import type { ChopHost } from '@avtools/native-webgpu/td-chop';
import { subscribeDrawing } from '@avtools/drawing-document/subscribe';

export function setup(host: ChopHost) {
  // Each edit updates the channels. TD keeps their values between messages.
  subscribeDrawing(
    host,
    'ws://127.0.0.1:5177/canvas?drawing=main',
    (document, revision) => {
      host.outputs.set(
        'shapes',
        document.freehand.nodes.length +
          document.polygon.nodes.length +
          document.circle.nodes.length,
      );
      host.outputs.set('revision', revision);
    },
    (status) => host.outputs.set('connected', status === 'connected' ? 1 : 0),
  );
}
