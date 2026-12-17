import js from '@eslint/js'
import svelte from 'eslint-plugin-svelte'
import globals from 'globals'

export default [
  js.configs.recommended,
  ...svelte.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        Plotly: 'readonly',
      },
    },
  },
  {
    ignores: ['dist/', 'node_modules/', 'test-results/', 'playwright-report/', 'artifacts/', 'public/out-of-office/', 'public/didun/', 'public/boids/', 'public/nerv/', 'public/biogas/vendor/', 'public/biogas/effects.js', 'public/js/stats.js', 'public/lab/'],
  },
  {
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^_', argsIgnorePattern: '^_', caughtErrorsIgnorePattern: '^_' }],
    },
  },
]
