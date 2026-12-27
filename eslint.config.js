import tseslint from 'typescript-eslint';
import wdio from 'eslint-plugin-wdio';

export default tseslint.config(
  { ignores: ['node_modules', 'allure-results', 'allure-report', 'logs', 'apps'] },
  ...tseslint.configs.recommended,
  wdio.configs['flat/recommended'],
  {
    rules: {
      'no-console': 'off',
      '@typescript-eslint/no-floating-promises': 'off',
    },
  },
);
