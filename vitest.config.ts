import { defineConfig } from 'vitest/config';

// Run only live code: the archive holds frozen snapshots and the mobile app has its own toolchain.
export default defineConfig({
  test: {
    include: ['backend/**/*.test.ts', 'packages/**/*.test.ts', 'mobile/src/**/*.test.ts', 'web/src/**/*.test.ts', 'saas-console/src/**/*.test.ts'],
    exclude: ['**/node_modules/**', 'archive/**'],
  },
});
