import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// `npm run dev` serves index.html (a sample shop page with the widget embedded).
// `npm run build` makes dist/ with the same page plus the widget script, for sharing.
export default defineConfig({
  plugins: [react()],
  base: "./",
  build: { assetsInlineLimit: 100_000 },
});
