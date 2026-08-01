import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// El sitio vive en https://caballerodenegroindra.github.io/Argyra/
// así que Vite necesita saber esa subcarpeta para encontrar sus archivos.
export default defineConfig({
  plugins: [react()],
  base: "/Argyra/",
});

