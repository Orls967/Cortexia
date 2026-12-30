// Loads the TypeScript simulation kernels in Node so asset generators use exactly the code that runs in the app.
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const ASSETS = join(ROOT, 'public', 'assets');

export async function withKernels(fn) {
  const server = await createServer({ root: ROOT, configFile: false, server: { middlewareMode: true, hmr: false, watch: null }, appType: 'custom', logLevel: 'error', optimizeDeps: { noDiscovery: true } });
  try {
    const load = (p) => server.ssrLoadModule(p);
    const [{ MODELS }, config, run, types, { VALIDATION_CASES }] = await Promise.all([
      load('/src/kernels/models/index.ts'), load('/src/kernels/core/config.ts'), load('/src/kernels/experiments/run.ts'), load('/src/kernels/core/types.ts'), load('/src/kernels/validation/cases.ts'),
    ]);
    return await fn({ MODELS, ...config, ...run, ...types, VALIDATION_CASES, load });
  } finally { await server.close(); }
}
