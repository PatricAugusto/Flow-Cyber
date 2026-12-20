import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
  * { box-sizing: border-box; }
  body {
    margin: 0;
    background: ${({ theme }) => theme.colors.bg.canvas};
    color: ${({ theme }) => theme.colors.text.primary};
    font-family: Inter, "Segoe UI", sans-serif;
  }
  button, input, textarea, select { font: inherit; }
  ::selection { background: rgba(69, 240, 184, 0.25); }
  #root { min-height: 100vh; }
`
