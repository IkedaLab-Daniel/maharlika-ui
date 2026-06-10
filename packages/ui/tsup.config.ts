import { defineConfig } from "tsup"

export default defineConfig({
  entry: ["src/**/*.tsx", "src/**/*.ts"],
  format: ["cjs", "esm"],
  dts: true,
  clean: true,
  external: ["react", "react-dom"],
  treeshake: true,
  splitting: false,
})

// Made with Bob
