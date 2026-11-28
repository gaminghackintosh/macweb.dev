import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";

export default defineConfig(({ mode }) => {
  const isProd = mode === "production";

  return {
    // В dev версия живёт по своему пути, в production — в корне сайта.
    base: isProd ? "/macweb.dev/" : "/macweb.dev/react/",

    plugins: [
      react({
        devTarget: "esnext",
        tsDecorators: true,
        loose: true,
      }),
    ],

    css: {
      preprocessorOptions: {
        scss: {
          api: "modern-compiler",
        },
      },
    },

    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            vendor: ['react', 'react-dom'],
            icons: ['react-icons'],
            finder: ['./src/features/finder/FinderContent'],
            safari: ['./src/features/safari/SafariContent'],
            notes: ['./src/features/notes/NotesContent'],
            terminal: ['./src/features/terminal/Terminal'],
            music: ['./src/features/music/MusicContent'],
            settings: ['./src/features/settings/SettingsContent'],
          },
          chunkFileNames: 'assets/[name]-[hash].js',
          entryFileNames: 'assets/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash].[ext]',
        },
        treeshake: true,
      },
      sourcemap: false,
      minify: 'esbuild',
      chunkSizeWarningLimit: 1000,
      target: 'esnext',
      cssMinify: true,
      assetsInlineLimit: 4096,
    },

    optimizeDeps: {
      include: ["react", "react-dom", "react-icons"],
      force: false,
    },

    server: {
      port: 5174,
      strictPort: true,
      open: false,
      hmr: { overlay: false },
      watch: { usePolling: false },
    },

    esbuild: {
      drop: isProd ? ["console", "debugger"] : [],
      minifyIdentifiers: isProd,
      minifySyntax: true,
      minifyWhitespace: isProd,
    },

    resolve: {
      alias: {
        "@": "/src",
        "@core": "/src/core",
        "@features": "/src/features",
        "@ui": "/src/ui",
        "@windows": "/src/windows",
        "@styles": "/src/styles",
        "@assets": "/src/assets",
        "@utils": "/src/utils",
        "@hooks": "/src/hooks",
        "@components": "/src/components",
      },
    },

    preview: {
      port: 4173,
      headers: {
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
        "X-Frame-Options": "DENY",
        "Referrer-Policy": "strict-origin-when-cross-origin",
      },
    },
  };
});
