import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "explorer-main",
      remotes: {
        employee: "http://localhost:5173/remoteEntry.js",
        employee_ui: "http://localhost:5174/remoteEntry.js",
        explorer_ui: "https://5175-explorer.netlify.app/assets/remoteEntry.js",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  server: {
    port: 5172,
  },
  build: {
    target: "esnext",
    minify: false,
    cssCodeSplit: false,
  },
});
