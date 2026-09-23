import { optimize, ProjectSchema } from "@craftman/core";
self.onmessage = (event: MessageEvent) => {
  try {
    self.postMessage({ result: optimize(ProjectSchema.parse(event.data)) });
  } catch (error) {
    self.postMessage({ error: (error as Error).message });
  }
};
