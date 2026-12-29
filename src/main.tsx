import React from 'react'
import { createRoot } from 'react-dom/client'
import { CssBaseline, ThemeProvider } from '@mui/material'
import './index.css'
import { theme } from './theme'
import { AppRouter } from './router'
import NotificationProvider from './notifications/NotificationProvider'

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <CssBaseline enableColorScheme />
      <NotificationProvider>
        <AppRouter />
      </NotificationProvider>
    </ThemeProvider>
  </React.StrictMode>,
)
