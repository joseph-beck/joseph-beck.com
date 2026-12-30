import '@/app/globals.css'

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
    (Story) => (
      <ThemeProvider>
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
