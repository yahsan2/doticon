import { defineConfig } from "tsup";

export default defineConfig([
  // Library build (CJS + ESM)
  {
    entry: ["src/index.ts"],
    format: ["cjs", "esm"],
    dts: true,
    splitting: true,
    treeshake: true,
    clean: true,
    external: ["react", "react-dom"],
  },
  // CLI build (ESM only)
  {
    entry: { cli: "src/cli/index.ts" },
    format: ["esm"],
    dts: false,
    splitting: false,
    treeshake: true,
    clean: false,
    banner: {
      js: "#!/usr/bin/env node",
    },
  },
]);
