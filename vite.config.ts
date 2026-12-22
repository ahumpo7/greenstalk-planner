import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

function swVersionPlugin(): Plugin {
  return {
    name: 'sw-version-plugin',
    apply: 'build',
    closeBundle() {
      const swPath = resolve('dist/sw.js');
      if (!existsSync(swPath)) return;
      const buildId = Date.now().toString(36);
      const content = readFileSync(swPath, 'utf-8');
      writeFileSync(swPath, content.replace('__BUILD_ID__', buildId), 'utf-8');
    },
  };
}

export default defineConfig({
  base: '/greenstalk-planner/',
  plugins: [react(), swVersionPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
        },
      },
    },
  },
});
