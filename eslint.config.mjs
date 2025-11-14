import airbnbBase from 'eslint-config-airbnb-base';
import importPlugin from 'eslint-plugin-import';

export default [
  {
    files: ['**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'commonjs',
    },
    plugins: {
      import: importPlugin,
    },
    rules: {
      ...airbnbBase.rules,

      // Custom overrides (Airbnb is strict — these make it more backend-friendly)
      'no-console': 'off', // allow console.log in backend
      'class-methods-use-this': 'off',
      'no-underscore-dangle': 'off',
      'import/no-extraneous-dependencies': 'off',
    },
  },
];
