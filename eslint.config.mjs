// eslint.config.mjs
import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import { FlatCompat } from "@eslint/eslintrc";
import { defineConfig } from "eslint/config";

const compat = new FlatCompat();

export default defineConfig([
  {
    ignores: ["backend/**", ".expo/**"]
  },
  js.configs.recommended,
  ...compat.extends("plugin:react/recommended"),
  // TS/TSX override: TypeScript and React rules
  ...compat.extends("plugin:@typescript-eslint/recommended").map(cfg => ({
    ...cfg,
    files: ["**/*.ts", "**/*.tsx"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: { project: "./tsconfig.json" },
      globals: { ...globals.browser, ...globals.node },
    },
    settings: {
      react: { version: "detect" }
    },
    rules: {
      ...(cfg.rules || {})
    },
  })),
  ...compat.extends("plugin:react/recommended").map(cfg => ({
    ...cfg,
    files: ["**/*.ts", "**/*.tsx"],
    settings: {
      react: { version: "detect" }
    },
    rules: {
      ...(cfg.rules || {})
    },
  })),
]);