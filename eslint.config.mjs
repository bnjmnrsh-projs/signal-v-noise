import neostandard from 'neostandard'
import importPlugin from 'eslint-plugin-import'
import promisePlugin from 'eslint-plugin-promise'
import { configs as jsoncConfigs } from 'eslint-plugin-jsonc'
// eslint-disable-next-line import/no-unresolved -- ESM package exports map
import jsonSchemaValidator from 'eslint-plugin-json-schema-validator'
import eslintConfigPrettier from 'eslint-config-prettier'
import globals from 'globals'

export default [
  {
    ignores: [
      'docs/**',
      'dist/**',
      'build/**',
      '.parcel-cache/**',
      'src/js/vendor/**',
      '**/node_modules/**',
      '**/package-lock.json'
    ]
  },
  ...neostandard({
    noStyle: true
  }),
  importPlugin.flatConfigs.recommended,
  promisePlugin.configs['flat/recommended'],
  ...jsoncConfigs['flat/recommended-with-json'],
  ...jsonSchemaValidator.configs['flat/recommended'],
  {
    files: ['src/js/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.browser
      }
    },
    rules: {
      'import/no-unresolved': ['error', { commonjs: true, amd: true }],
      'import/named': 'error',
      'import/namespace': 'error',
      'import/default': 'error',
      'import/export': 'error'
    }
  },
  {
    files: ['signal-v-noise-worker/src/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.serviceworker
      }
    }
  },
  {
    files: ['.*.js', '*.js', '*.mjs'],
    languageOptions: {
      ecmaVersion: 'latest',
      globals: {
        ...globals.node
      }
    }
  },
  {
    files: ['tests/**/*.js'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: {
        ...globals.node
      }
    },
    rules: {
      'import/named': 'off'
    }
  },
  eslintConfigPrettier
]
