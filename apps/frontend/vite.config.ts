import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5273,
    proxy: {
      "/api": {
        target: "http://localhost:4601",
        changeOrigin: true,
      },
    },
    allowedHosts: ['voice-ai-demo-vi.firetell.com'],
  },
});
