import { useState } from 'react'
import styled from 'styled-components'
import { login } from '../services/authApi'

const Screen = styled.main`
  min-height: 100vh; display: grid; place-items: center; padding: 24px;
`
const Form = styled.form`
  width: min(360px, 100%); display: grid; gap: 14px; padding: 28px;
  background: #11151d; border: 1px solid #303844; border-radius: 12px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.48);
`
const Title = styled.h1` margin: 0 0 4px; font-size: 22px; color: #edf2f7; `
const Field = styled.label`
  display: grid; gap: 6px; color: #98a2b3; font-size: 12px; font-weight: 700;
`
const Input = styled.input`
  height: 42px; padding: 0 12px; outline: none;
  border: 1px solid #303844; border-radius: 8px;
  background: #0d1016; color: #edf2f7;
  &:focus { border-color: #45f0b8; box-shadow: 0 0 0 3px rgba(69, 240, 184, 0.08); }
`
const Submit = styled.button`
  height: 42px; border: 1px solid rgba(69, 240, 184, 0.32);
  border-radius: 8px; background: #45f0b8; color: #092016;
  font-weight: 800; cursor: pointer;
  &:disabled { opacity: 0.6; cursor: wait; }
`
const ErrorText = styled.p` margin: 0; color: #ff7d7d; font-size: 13px; `

export function LoginScreen({ initialError, onSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(initialError)
  const [sending, setSending] = useState(false)

  async function submit(event) {
    event.preventDefault()
    setSending(true)
    setError(null)
    try {
      await login(username.trim(), password)
      onSuccess()
    } catch (requestError) {
      setError(requestError.message)
      setSending(false)
    }
  }

  return (
    <Screen>
      <Form onSubmit={submit}>
        <Title>Flow Cyber</Title>
        <Field>
          Usuário
          <Input value={username} onChange={(event) => setUsername(event.target.value)} autoComplete="username" autoFocus required />
        </Field>
        <Field>
          Senha
          <Input type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoComplete="current-password" required />
        </Field>
        {error && <ErrorText role="alert">{error}</ErrorText>}
        <Submit type="submit" disabled={sending}>{sending ? 'Entrando...' : 'Entrar'}</Submit>
      </Form>
    </Screen>
  )
}
