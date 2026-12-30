import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import react from "@vitejs/plugin-react";
import tailwind from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

export default defineConfig(({ command }) => ({
  resolve: { tsconfigPaths: true },
  build: { rolldownOptions: { external: ["cloudflare:workers"] } },
  plugins: [
    tailwind(),
    tanstackStart({ server: { entry: "server" } }),
    react(),
    command === "build" && !process.env["SITE_BUILD"] && nitro({ preset: "node-server" }),
  ],
}));
