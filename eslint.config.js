import { reactConfig } from '@gdkriti/config/eslint';
import { defineConfig } from 'eslint/config';

export default defineConfig(reactConfig, {
  // Storybook's CSF format and main/preview/manager files require `export default`.
  files: ['**/*.stories.tsx', '.storybook/**'],
  rules: { 'no-restricted-syntax': 'off' },
});
