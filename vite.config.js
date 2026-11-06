import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite poslužuje index.html za svaku nepoznatu adresu (i u "dev" i u "preview"),
// pa rute rade pri izravnom upisu adrese i osvježavanju stranice.
export default defineConfig({
  plugins: [react()],
  server: { port: 5173 },
  preview: { port: 4173 },
});
