// @ts-check

import eslint from '@eslint/js'
import { defineConfig } from 'eslint/config'
import tseslint from 'typescript-eslint'

export default defineConfig({
   extends: [
        eslint.configs.recommended,
        ...tseslint.configs.recommendedTypeChecked,
    ],
        ignores: [
            'dist/**',
        'node_modules',
        'eslint.config.mjs',
        'jest.config.js',
        '**/*.spec.ts',      // <-- IMPORTANT FIX
        '**/*.test.ts'       // <-- IMPORTANT FIX
        ],


    
        languageOptions: {
            parserOptions: {
                projectService: true,
                tsconfigRootDir: import.meta.dirname,
            },
        },
        rules: {
            // 'no-console':'error',
            // 'dot-notation': 'error',
            "@typescript-eslint/no-misused-promises":"off"
        },
    })
