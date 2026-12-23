import { useState } from 'react'
import styled, { keyframes } from 'styled-components'
import { login } from '../services/authApi'
import { FluidBackground } from './FluidBackground'

const rise = keyframes`
  from { opacity: 0; transform: translateY(12px); }
  to { opacity: 1; transform: translateY(0); }
`

const Screen = styled.main`
  position: relative; z-index: 1;
  min-height: 100vh; display: grid; place-items: center; padding: 24px;
`
const Card = styled.section`
  position: relative; overflow: hidden;
  width: min(400px, 100%); padding: 36px 32px 28px;
  background: rgba(16, 20, 28, 0.78);
  backdrop-filter: blur(18px);
  border: 1px solid ${({ theme }) => theme.colors.glass.border};
  border-radius: 16px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.48), inset 0 1px 0 ${({ theme }) => theme.colors.glass.highlight};
  animation: ${rise} 420ms ease-out both;

  &::before {
    content: ''; position: absolute; inset: 0 0 auto; height: 2px;
    background: linear-gradient(90deg, transparent, #45f0b8, ${({ theme }) => theme.colors.violet[400]}, transparent);
  }

  @media (max-width: 420px) { padding: 28px 20px 22px; }
  @media (prefers-reduced-motion: reduce) { animation: none; }
`
const Heading = styled.header`
  display: grid; justify-items: center; gap: 6px;
  margin-bottom: 28px; text-align: center;
`
const Shield = styled.div`
  width: 56px; height: 56px; margin-bottom: 10px;
  display: grid; place-items: center; border-radius: 15px;
  background: linear-gradient(135deg, #172119, #10151a);
  border: 1px solid rgba(69, 240, 184, 0.38);
  box-shadow: 0 0 32px rgba(69, 240, 184, 0.16);
  color: #45f0b8; font-size: 25px;
`
const Title = styled.h1`
  margin: 0; font-size: 28px; font-weight: 760; letter-spacing: -1px;
  color: ${({ theme }) => theme.colors.text.strong};
`
const Subtitle = styled.p` margin: 0; color: #7f8998; font-size: 13px; `
const Form = styled.form` display: grid; gap: 16px; `
const Field = styled.div` display: grid; gap: 7px; `
const Label = styled.label`
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 12px; font-weight: 700;
`
const InputWrap = styled.div` position: relative; `
const Input = styled.input`
  width: 100%; height: 46px; padding: 0 ${(p) => p.$hasToggle ? '84px' : '14px'} 0 14px;
  outline: none; border: 1px solid #303844; border-radius: 8px;
  background: #0d1016; color: #edf2f7;
  transition: border-color 160ms ease, box-shadow 160ms ease;
  &:hover { border-color: #3a4655; }
  &:focus { border-color: #45f0b8; box-shadow: 0 0 0 3px rgba(69, 240, 184, 0.1); }
  &:-webkit-autofill {
    -webkit-box-shadow: 0 0 0 100px #0d1016 inset;
    -webkit-text-fill-color: #edf2f7;
  }
`
const Toggle = styled.button`
  position: absolute; right: 6px; top: 50%; transform: translateY(-50%);
  height: 32px; padding: 0 10px; border: 0; border-radius: 6px;
  background: transparent; color: #7f8998; font-size: 11px; font-weight: 800; cursor: pointer;
  &:hover { color: #45f0b8; background: rgba(69, 240, 184, 0.08); }
`
const Warning = styled.p`
  margin: 0; font-size: 12px; color: ${({ theme }) => theme.colors.warning.base};
`
const ErrorText = styled.p`
  margin: 0; padding: 10px 12px; border-radius: 8px; font-size: 13px;
  color: ${({ theme }) => theme.colors.danger.base};
  background: ${({ theme }) => theme.colors.danger.tint};
  border: 1px solid ${({ theme }) => theme.colors.danger.border};
`
const Submit = styled.button`
  height: 46px; margin-top: 4px;
  border: 1px solid rgba(69, 240, 184, 0.42); border-radius: 8px;
  background: #45f0b8; color: #092016; font-weight: 800; cursor: pointer;
  box-shadow: 0 12px 32px rgba(69, 240, 184, 0.14);
  transition: transform 160ms ease, filter 160ms ease;
  &:hover:not(:disabled) { transform: translateY(-1px); filter: brightness(1.04); }
  &:focus-visible { outline: 2px solid #edf2f7; outline-offset: 2px; }
  &:disabled { opacity: 0.6; cursor: wait; }
`
const Footer = styled.p`
  margin: 22px 0 0; text-align: center; color: #66727f; font-size: 11px;
`

export function LoginScreen({ initialError, onSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [capsLock, setCapsLock] = useState(false)
  const [error, setError] = useState(initialError)
  const [sending, setSending] = useState(false)

  function checkCapsLock(event) {
    setCapsLock(Boolean(event.getModifierState?.('CapsLock')))
  }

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
    <>
      <FluidBackground />
      <Screen>
        <Card>
          <Heading>
            <Shield aria-hidden="true">F</Shield>
            <Title>Flow Cyber</Title>
            <Subtitle>Seu workspace de pesquisas em cibersegurança</Subtitle>
          </Heading>
          <Form onSubmit={submit}>
            <Field>
              <Label htmlFor="login-username">Usuário</Label>
              <Input
                id="login-username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                autoComplete="username"
                autoFocus
                required
              />
            </Field>
            <Field>
              <Label htmlFor="login-password">Senha</Label>
              <InputWrap>
                <Input
                  id="login-password"
                  $hasToggle
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  onKeyDown={checkCapsLock}
                  onKeyUp={checkCapsLock}
                  onBlur={() => setCapsLock(false)}
                  autoComplete="current-password"
                  required
                />
                <Toggle
                  type="button"
                  aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                  onClick={() => setShowPassword((current) => !current)}
                >
                  {showPassword ? 'Ocultar' : 'Mostrar'}
                </Toggle>
              </InputWrap>
              {capsLock && <Warning role="status">Caps Lock está ativado.</Warning>}
            </Field>
            {error && <ErrorText role="alert">{error}</ErrorText>}
            <Submit type="submit" disabled={sending}>{sending ? 'Entrando...' : 'Entrar'}</Submit>
          </Form>
          <Footer>Acesso restrito · a sessão dura 7 dias</Footer>
        </Card>
      </Screen>
    </>
  )
}
