import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AuthGate } from './components/AuthGate'
import { ThemeProvider } from 'styled-components'
import { theme } from './theme'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ThemeProvider theme={theme}>
      <AuthGate>{(logout) => <App onLogout={logout} />}</AuthGate>
    </ThemeProvider>
  </StrictMode>,
)
