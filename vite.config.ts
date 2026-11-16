import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Static single-page build → dist/ (served by Cloudflare Workers static assets)
export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2022",
    cssCodeSplit: false,
    rollupOptions: {
      output: {
        manualChunks: { motion: ["gsap", "lenis"], react: ["react", "react-dom"] },
      },
    },
  },
});
