import { defineConfig } from "vite";
export default defineConfig({
  server: {
    port: 4178,
    strictPort: true,
    proxy: { "/api": "http://127.0.0.1:3018" },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: { three: ["three"], react: ["react", "react-dom"] },
      },
    },
  },
});
