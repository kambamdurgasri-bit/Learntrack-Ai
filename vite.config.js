import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// LearnTrack AI — frontend build config.
// Kept intentionally minimal: no extra plugins beyond what the approved
// stack (React + JS) requires.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
  },
});
