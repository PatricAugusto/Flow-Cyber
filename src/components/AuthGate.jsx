import { useEffect, useState } from 'react'
import { SESSION_EXPIRED_EVENT } from '../services/apiFetch'
import { getSession, logout } from '../services/authApi'
import { GlobalStyle } from '../styles/globalStyles'
import { LoginScreen } from './LoginScreen'

export function AuthGate({ children }) {
  const [status, setStatus] = useState('checking')
  const [error, setError] = useState(null)

  useEffect(() => {
    getSession()
      .then(() => setStatus('in'))
      .catch((requestError) => {
        // "Não autenticado" é o caso normal; só avisa quando é outro problema.
        if (requestError.message !== 'Não autenticado.') setError(requestError.message)
        setStatus('out')
      })

    const expire = () => setStatus('out')
    window.addEventListener(SESSION_EXPIRED_EVENT, expire)
    return () => window.removeEventListener(SESSION_EXPIRED_EVENT, expire)
  }, [])

  async function handleLogout() {
    try {
      await logout()
      setError(null)
      setStatus('out')
    } catch (requestError) {
      window.alert(`Não foi possível sair: ${requestError.message}`)
    }
  }

  if (status === 'in') return children(handleLogout)

  return (
    <>
      <GlobalStyle />
      {status === 'out' && (
        <LoginScreen
          initialError={error}
          onSuccess={() => {
            setError(null)
            setStatus('in')
          }}
        />
      )}
    </>
  )
}
