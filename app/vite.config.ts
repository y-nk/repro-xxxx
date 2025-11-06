import react from '@vitejs/plugin-react-swc'
import { VitePluginNode } from 'vite-plugin-node'
import tsconfigPaths from 'vite-tsconfig-paths'
import { defineConfig } from 'vite'

export default defineConfig(({ mode }) => ({
  build: {
    rollupOptions: {
      output: {
        preserveModules: true,
        preserveModulesRoot: 'src',
      },
    },
  },
  clearScreen: false,
  envPrefix: ['API_'],
  // Note: This ensures decorators work for vitest
  esbuild: {
    tsconfigRaw: {
      compilerOptions: {
        experimentalDecorators: true,
        emitDecoratorMetadata: true,
      },
    },
  },
  plugins: [
    react({ tsDecorators: true }),
    tsconfigPaths({ root: './' }),
    // prettier-ignore
    mode !== 'test' ?
      VitePluginNode({
        adapter: 'fastify',
        appPath: './src/index.ts',
        exportName: 'app',
        initAppOnBoot: true,
        outputFormat: 'es',
        reloadAppOnFileChange: true,
        tsCompiler: 'swc',
      }) : [],
  ],
  server: {
    port: 3000,
  },
}))
