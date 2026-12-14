module.exports = {
  root: true,
  env: { browser: true, es2020: true },
  extends: [
    'eslint:recommended',
    'plugin:react/recommended',
    'plugin:react/jsx-runtime',
    'plugin:react-hooks/recommended',
  ],
  ignorePatterns: ['dist', '.eslintrc.cjs'],
  parserOptions: { ecmaVersion: 'latest', sourceType: 'module' },
  settings: { react: { version: '18.2' } },
  plugins: ['react-refresh'],
  rules: {
    'react-refresh/only-export-components': [
      'warn',
      { allowConstantExport: true },
    ],
    // Props come from the static content module, not from untrusted callers;
    // runtime propTypes checks are also dropped in React 19, so adding the
    // prop-types package now would be dead weight after the upgrade.
    'react/prop-types': 'off',
  },
  overrides: [
    {
      // Tailwind loads its config as CommonJS
      files: ['tailwind.config.js'],
      env: { node: true },
    },
  ],
}
