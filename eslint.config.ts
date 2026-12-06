import { configApp } from "@adonisjs/eslint-config";
import createConfig from "@seedcord/eslint-config";

const seedcordConfig = createConfig({
  tsconfigRootDir: import.meta.dirname,
  registerDiscordjsPlugin: true,
  registerImportPlugin: "off", // You can change this if you want.
  registerSeedcordPlugin: true,
  registerTsdocPlugin: false,
  generalIgnores: ["**/seedcord-gen.ts"],
});

export default configApp(
  ...seedcordConfig,
  {
    ignores: ["bin/**/*.ts"],
  },
  {
    rules: {
      "@typescript-eslint/no-unsafe-return": "off",
      "@typescript-eslint/explicit-function-return-type": "off",
      "@typescript-eslint/explicit-module-boundary-types": "off",
    },
  },
  {
    name: "Test Overrides",
    files: ["tests/**/*.ts"],
    rules: {
      "no-restricted-syntax": "off",
    },
  },
);
