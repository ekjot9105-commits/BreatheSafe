/**
 * @fileoverview Vitest configuration for the BreatheSafe application.
 * Configures the test runner with React support, jsdom environment,
 * path aliases, and coverage reporting.
 */

import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vitest/config';

const SOURCE_DIRECTORY = './src';
const COVERAGE_THRESHOLD = 80;

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(import.meta.dirname, SOURCE_DIRECTORY),
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test-setup.ts'],
    include: ['src/**/*.{test,spec}.{ts,tsx}'],
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json', 'html'],
      include: [
        'src/modules/**/domain/**/*.{ts,tsx}',
        'src/shared/lib/**/*.{ts,tsx}',
      ],
      exclude: [
        'src/**/*.{test,spec}.{ts,tsx}',
        'src/**/index.ts',
        'src/test-setup.ts',
        'src/shared/lib/env.ts',
        'src/shared/lib/api-client.ts',
      ],
      thresholds: {
        branches: COVERAGE_THRESHOLD,
        functions: COVERAGE_THRESHOLD,
        lines: COVERAGE_THRESHOLD,
        statements: COVERAGE_THRESHOLD,
      },
    },
  },
});
