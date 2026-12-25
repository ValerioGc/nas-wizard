import { fileURLToPath, URL } from 'node:url';

import vue from '@vitejs/plugin-vue';
import type { UserConfig } from 'vite';

import combineSelectors from 'postcss-combine-duplicated-selectors';
import purgecss from '@fullhuman/postcss-purgecss';
import cssnano from 'cssnano';
import defaultPreset from 'cssnano/presets/default';

/**
 * The classes the components put together at runtime (`common_spinner_${size}`). PurgeCSS only
 * keeps a class whose whole name it finds in the sources, so without these the variants vanish
 * from the build. `src/tests/scripts/build.spec.ts` checks every prefix is here.
 */
export const RUNTIME_CLASS_PREFIXES = [
  'alert_banner_',
  'common_icon_',
  'common_spinner_',
  'wizard_disk_',
];

export const commonConfig: UserConfig = {
  plugins: [vue()],
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: `@use '@/styles/global' as *;\n`,
      },
    },

    postcss: {
      plugins: [
        combineSelectors({ removeDuplicatedProperties: true }),
        purgecss({
          content: ['./index.html', './src/**/*.vue', './src/**/*.ts', './src/**/*.scss'],
          safelist: {
            standard: [
              /^v-/,
              /^dark/,
              ...RUNTIME_CLASS_PREFIXES.map((prefix) => new RegExp(`^${prefix}`)),
            ],
          },
          defaultExtractor: (content) => content.match(/[\w-/:]+(?<!:)/g) ?? [],
        }),
        cssnano({ preset: defaultPreset }),
      ],
    },
  },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '@tests': fileURLToPath(new URL('./src/tests', import.meta.url)),
      '@scripts': fileURLToPath(new URL('./scripts', import.meta.url)),
    },
  },
};
