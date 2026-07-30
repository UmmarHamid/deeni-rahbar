const expoConfig = require('eslint-config-expo/flat');
const prettierPlugin = require('eslint-plugin-prettier');
const prettierConfig = require('eslint-config-prettier');

const expoTsConfig = expoConfig.find(config => config.plugins && config.plugins['@typescript-eslint']);
const tsPlugin = expoTsConfig ? expoTsConfig.plugins['@typescript-eslint'] : null;

module.exports = [
  ...expoConfig,
  {
    plugins: {
      prettier: prettierPlugin,
      ...(tsPlugin ? { '@typescript-eslint': tsPlugin } : {}),
    },
    rules: {
      // Direct synchronization: Injects your preferred Prettier layout into ESLint globally
      'prettier/prettier': [
        'error',
        {
          singleQuote: true,
          trailingComma: 'es5',
          printWidth: 100,
          tabWidth: 2,
          bracketSpacing: true,
          arrowParens: 'avoid'
        },
      ],
      'react/react-in-jsx-scope': 'off',
      'react/no-unescaped-entities': 'off',
      ...(tsPlugin ? { '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }] } : {}),
    },
  },
  prettierConfig, // Disables all standard ESLint style rules so only the configuration block above runs
  {
    ignores: [
      '.expo/*',
      'dist/*',
      'node_modules/*',
      'expo-env.d.ts',
      'babel.config.js',
      'metro.config.js',
      '.rnstorybook/*',
    ],
  },
];
