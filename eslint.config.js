import js from '@eslint/js'
import globals from 'globals'
import pluginVue from 'eslint-plugin-vue'
import pluginCypress from 'eslint-plugin-cypress'
import skipFormatting from '@vue/eslint-config-prettier/skip-formatting'

export default [
  { ignores: ['**/dist/**', '**/coverage/**'] },
  js.configs.recommended,
  ...pluginVue.configs['flat/essential'],
  {
    languageOptions: {
      ecmaVersion: 'latest',
      globals: { ...globals.browser },
    },
  },
  {
    files: ['**/*.vue'],
    rules: {
      // Components follow the folder/index.vue convention (AppHeader/index.vue)
      'vue/multi-word-component-names': 'off',
      // Templates are written in Pug, which ESLint cannot read: variables used
      // only in the template would be reported as unused.
      'no-unused-vars': 'off',
    },
  },
  {
    files: ['*.config.js', 'vitest.setup.js'],
    languageOptions: { globals: { ...globals.node } },
  },
  {
    files: ['src/**/*.spec.js'],
    languageOptions: { globals: { ...globals.node, ...globals.vitest } },
  },
  {
    ...pluginCypress.configs.recommended,
    files: ['cypress/**/*.{js,ts}'],
  },
  skipFormatting,
]
