import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Keep the REACT_APP_ names from the Create React App days so existing
  // .env files and hosting environment variables keep working.
  envPrefix: ["VITE_", "REACT_APP_"],
  server: { port: 3000 },
  build: {
    outDir: "build",
    // Firebase is most of the bundle; a separate chunk caches across app releases.
    rollupOptions: {
      output: { manualChunks: { firebase: ["firebase/app", "firebase/firestore"] } },
    },
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
  },
});
