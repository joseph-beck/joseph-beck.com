import '@/app/globals.css'

import { withThemeByClassName } from '@storybook/addon-themes'
import { definePreview } from '@storybook/nextjs-vite'
import { Geist, Geist_Mono } from 'next/font/google'

import { ThemeProvider } from '@/components/theme/ThemeProvider'
import { cn } from 'cn'

const geistMonoHeading = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-heading',
})

const geist = Geist({
  subsets: ['latin'],
  variable: '--font-sans',
})

const fontMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
})

export default definePreview({
  addons: [],
  decorators: [
    withThemeByClassName({
      defaultTheme: 'light',
      themes: {
        light: 'light',
        dark: 'dark',
      },
    }),
    (Story, context) => (
      <ThemeProvider defaultTheme={context.globals.theme}>
        <div className={cn('antialiased', fontMono.variable, 'font-sans', geist.variable, geistMonoHeading.variable)}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
  parameters: {
    nextjs: {
      appDirectory: true,
    },
    controls: {
      disable: true,
    },
  },
})
