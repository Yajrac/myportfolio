import js from '@eslint/js';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import globals from 'globals';

const noInlineStyle = 'Use a .module.css file instead of inline styles.';

export default [
  { ignores: ['dist', 'coverage'] },
  js.configs.recommended,
  react.configs.flat.recommended,
  react.configs.flat['jsx-runtime'],
  jsxA11y.flatConfigs.recommended,
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: { globals: { ...globals.browser, ...globals.vitest } },
    settings: { react: { version: 'detect' } },
    plugins: { 'react-hooks': reactHooks },
    rules: {
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'error',
      'react/prop-types': 'off',
      'react/no-danger': 'error',
      'react/forbid-dom-props': ['error', { forbid: [{ propName: 'style', message: noInlineStyle }] }],
      'react/forbid-component-props': ['error', { forbid: [{ propName: 'style', message: noInlineStyle }] }],
      'react/forbid-elements': ['error', { forbid: ['style', 'script'] }],
    },
  },
];
