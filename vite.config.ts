import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  root: "client",
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "client"),
      "@shared": path.resolve(__dirname, "shared"),
    },
  },
  publicDir: path.resolve(__dirname, "public"),
  build: {
    outDir: "../dist/spa",
    emptyOutDir: true,
  },
});
