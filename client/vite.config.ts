import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
  },
  build: {
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return;

          if (id.includes("radix") || id.includes("vaul")) return "ui-vendor";
          if (id.includes("fullcalendar")) return "calendar-vendor";

          return "vendor";
        },
      },
    },
  },
});
