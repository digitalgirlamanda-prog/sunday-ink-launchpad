import { build } from "esbuild";
await build({
  entryPoints: ["dist/server/server.js"],
  outfile: "dist/server/index.js",
  bundle: true,
  format: "esm",
  platform: "node",
  conditions: ["worker", "workerd"],
  external: ["cloudflare:workers"],
  define: { "process.env.NODE_ENV": '"production"' },
  minify: true,
});
