'use client'

import { type ReactNode } from 'react'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'

// Create a basic theme with TypeScript support
const theme = createTheme({
  // Theme customization can be added later
  palette: {
    background: {
      default: '#f5f5f5'
    }
  }
})

interface BlankLayoutProps {
  children: ReactNode
}

const BlankLayout = ({ children }: BlankLayoutProps) => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <main className="min-h-screen flex items-center justify-center">
        <div className="w-full  p-6">
          {children}
        </div>
      </main>
    </ThemeProvider>
  )
}

export default BlankLayout