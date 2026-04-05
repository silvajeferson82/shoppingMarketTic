import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      reactHooks.configs.recommended,
      reactHooks.configs.recommendedTypeScriptLatest,
      react.configs.recommended,
      "plugin:tailwindcss/recommended"
    ],
    parserOptions: {
      ecmaVersion: "latest",
      sourceType: 'module',
      project: ["tsconfig.json", "tsconfig.node.json"],
      tsconfigRootDir: import.meta.dirname,
    },
    plugins: ["react-refresh", "@typescript-eslint", "react", "tailwindcss"],
    rules: {
      "react-refresh/only-export-components": [
        'warn',
        { allowConstantExport: true }
      ],
      "@typescript-eslint/no-unsafe-call": "off",
      "@typescript-eslint/no-unsafe-assignment": "off"
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
])
