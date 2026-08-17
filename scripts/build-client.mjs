import { build } from "esbuild";

const id = "dsh-client-musk-intensity-skin";

await build({
  entryPoints: ["src/client/index.tsx"],
  outfile: "lib/client.js",
  bundle: true,
  format: "cjs",
  platform: "browser",
  target: "es2022",
  jsx: "automatic",
  sourcemap: true,
  loader: { ".css": "text" },
  external: [
    "react",
    "react/jsx-runtime",
    "@deepseek-ai/dsh-client-runtime/client",
  ],
  define: {
    "process.env.NODE_ENV": '"production"',
  },
  banner: {
    js: `window.__ModuleLoader__.load({id:${JSON.stringify(id)},factory:(require)=>{var module={exports:{}};var exports=module.exports;`,
  },
  footer: {
    js: "return module.exports;}});",
  },
});
