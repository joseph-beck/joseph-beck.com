import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

import { defineMain } from '@storybook/nextjs-vite/node'

const projectRoot = resolve(fileURLToPath(new URL('..', import.meta.url)))

export default defineMain({
  addons: [],
  framework: '@storybook/nextjs-vite',
  stories: ['../**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  async viteFinal(config) {
    const { mergeConfig } = await import('vite')

    return mergeConfig(config, {
      resolve: {
        alias: {
          '@': projectRoot,
        },
      },
    })
  },
})
