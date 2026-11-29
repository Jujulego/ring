import js from '@eslint/js';
import globals from 'globals';
import ts from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig(
  globalIgnores(['.pnp.*', '.yarn', 'crates/*/assets', 'dist', 'coverage', 'target']),
  {
    languageOptions: { globals: globals.node },
    linterOptions: {
      reportUnusedDisableDirectives: 'error'
    }
  },
  {
    files: ['**/*.js', '**/*.jsx', '**/*.ts', '**/*.tsx', 'npm/ring/bin/ring'],
    extends: [
      js.configs.recommended
    ],
    rules: {
      quotes: ['error', 'single'],
      semi: ['error', 'always'],
    }
  },
  {
    files: ['**/*.ts', '**/*.tsx'],
    extends: [...ts.configs.recommendedTypeChecked],
    languageOptions: {
      parserOptions: {
        project: ['./scripts/tsconfig.json'],
        tsconfigRootDir: import.meta.dirname,
      }
    },
    rules: {
      '@typescript-eslint/no-unused-expressions': ['error', {
        allowTaggedTemplates: true
      }]
    }
  }
);