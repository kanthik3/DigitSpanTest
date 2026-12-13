import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite serves the app during development and bundles it for production.
export default defineConfig({
  // Enable React JSX and fast refresh while editing.
  plugins: [react()],
  // Use relative file paths so the built app can be hosted from a subfolder too.
  base: "./",
});
