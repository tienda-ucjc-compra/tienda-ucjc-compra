import { defineConfig } from 'vite';

// Copiad este fichero a vuestro repo de pieza como vite.config.js.
// Produce un único módulo ES: dist/remote.js
export default defineConfig({
  // Versión que exporta remote.js: la pone el workflow de release a partir del tag (VITE_APP_VERSION).
  // En local queda "dev".
  define: {
    __VERSION__: JSON.stringify((process.env.VITE_APP_VERSION || 'dev').replace(/^v/, '')),
  },
  build: {
    lib: {
      entry: 'src/main.js',
      formats: ['es'],
      fileName: () => 'remote.js',
    },
    rollupOptions: {
      output: {
        inlineDynamicImports: true,
      },
    },
  },
});
