'use client'

import { ThemeProvider as NextThemesProvider } from 'next-themes'
import { type ComponentProps, type ReactElement, type ReactNode } from 'react'

interface ThemeProviderProps extends ComponentProps<typeof NextThemesProvider> {
  theme?: 'dark' | 'light' | 'system'
  children?: ReactNode
}

const ThemeProvider = ({ children, defaultTheme, ...props }: ThemeProviderProps): ReactElement => (
  <NextThemesProvider
    {...props}
    disableTransitionOnChange
    enableSystem
    attribute="class"
    defaultTheme={defaultTheme ?? 'dark'}
  >
    {children}
  </NextThemesProvider>
)

export { ThemeProvider }
