import { defineConfig } from 'vite'
import uni from '@dcloudio/vite-plugin-uni'
import { resolve } from 'node:path'

export default defineConfig(({ mode }) => {
  const isDev = mode === 'development'

  return {
    plugins: [uni()],

    resolve: {
      alias: {
        '@': resolve(__dirname, 'src'),
      },
    },

    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@use "@/styles/variables" as *; @use "@/styles/mixins" as *;`,
          api: 'modern-compiler',
          silenceDeprecations: ['legacy-js-api'],
        },
      },
    },

    define: {
      __DEV__: isDev,
      __APP_VERSION__: JSON.stringify(process.env.npm_package_version ?? '0.1.0'),
    },

    build: {
      minify: 'terser',
      sourcemap: isDev,
      cssTarget: 'chrome61',
      target: 'esnext',
      rollupOptions: {
        output: {
          chunkFileNames: 'js/[name]-[hash].js',
          entryFileNames: 'js/[name]-[hash].js',
          assetFileNames: '[ext]/[name]-[hash].[ext]',
        },
      },
    },
  }
})
