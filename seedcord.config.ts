import { join } from "node:path";
import { defineConfig } from "seedcord";

const { dirname } = import.meta;

export default defineConfig({
  root: join(dirname, "providers", "seedcord"),
  instance: "seedcord_instance.ts",
  vitePlugins: () => [],
});
