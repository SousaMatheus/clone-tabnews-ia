import { defineConfig, globalIgnores } from 'eslint/config';
import js from '@eslint/js';
import nextVitals from 'eslint-config-next/core-web-vitals';
import prettier from 'eslint-config-prettier/flat';
import vitest from '@vitest/eslint-plugin';

const eslintConfig = defineConfig([
  js.configs.recommended,
  ...nextVitals,
  {
    files: ['tests/**/*.test.{js,mjs,cjs,jsx,ts,tsx}'],
    plugins: {
      vitest,
    },
    rules: {
      ...vitest.configs.recommended.rules,
      'vitest/no-restricted-vi-methods': [
        'error',
        {
          mock: 'Mocks não são permitidos nos testes (AGENTS.md). Use o servidor e o banco de dados reais.',
          doMock:
            'Mocks não são permitidos nos testes (AGENTS.md). Use o servidor e o banco de dados reais.',
          mockObject:
            'Mocks não são permitidos nos testes (AGENTS.md). Use o servidor e o banco de dados reais.',
          spyOn:
            'Mocks/spies não são permitidos nos testes (AGENTS.md). Use o servidor e o banco de dados reais.',
          fn: 'Mocks não são permitidos nos testes (AGENTS.md). Use o servidor e o banco de dados reais.',
          stubGlobal:
            'Mocks/stubs globais não são permitidos nos testes (AGENTS.md). Use o servidor e o banco de dados reais.',
        },
      ],
    },
  },
  prettier,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    '.next/**',
    'out/**',
    'build/**',
    'next-env.d.ts',
  ]),
]);

export default eslintConfig;
