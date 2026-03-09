import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import path from "node:path";
import tailwindcss from "@tailwindcss/vite";
import VueRouter from "vue-router/vite";
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss({
      optimize: true,
    }),
    VueRouter(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        codeSplitting: true,
      },
    },
    target: "esnext",
    minify: "oxc",
    cssMinify: "lightningcss",
  },
});
