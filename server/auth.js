import { createHmac, scryptSync, timingSafeEqual } from 'node:crypto'

const COOKIE_NAME = 'flow_session'
const SESSION_SECONDS = 7 * 24 * 60 * 60
const MAX_FAILURES = 5
const BLOCK_MS = 15 * 60 * 1000

// Contagem em memória: na Vercel vale por instância da função, não globalmente.
const failures = new Map()

function getConfig() {
  const { AUTH_USERNAME, AUTH_PASSWORD_HASH, AUTH_SECRET } = process.env
  if (!AUTH_USERNAME || !AUTH_PASSWORD_HASH || !AUTH_SECRET) return null
  return { username: AUTH_USERNAME, passwordHash: AUTH_PASSWORD_HASH, secret: AUTH_SECRET }
}

function safeEqual(a, b) {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

// Formato do hash: <salt em hex>:<scrypt em hex>
function passwordMatches(password, passwordHash) {
  const [salt, expected] = passwordHash.split(':')
  if (!salt || !expected) return false
  return safeEqual(scryptSync(password, salt, 64).toString('hex'), expected)
}

// A senha entra na chave: trocar a senha encerra as sessões abertas.
function sign(value, config) {
  return createHmac('sha256', `${config.secret}.${config.passwordHash}`).update(value).digest('base64url')
}

function hasValidSession(request, config) {
  const cookie = (request.headers.cookie || '')
    .split(';')
    .map((part) => part.trim())
    .find((part) => part.startsWith(`${COOKIE_NAME}=`))
  if (!cookie) return false

  const [expiresAt, signature] = cookie.slice(COOKIE_NAME.length + 1).split('.')
  if (!expiresAt || !signature) return false
  return safeEqual(signature, sign(expiresAt, config)) && Number(expiresAt) > Date.now()
}

function cookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'strict',
    secure: Boolean(process.env.VERCEL) || process.env.NODE_ENV === 'production',
    path: '/api',
  }
}

function clientAddress(request) {
  // Na Vercel o cabeçalho é preenchido pela plataforma; fora dela o cliente poderia forjá-lo.
  const forwarded = process.env.VERCEL && request.headers['x-forwarded-for']
  return forwarded ? forwarded.split(',')[0].trim() : request.socket.remoteAddress
}

export function requireAuth(request, response, next) {
  if (request.path === '/health' || request.path.startsWith('/auth/')) return next()

  const config = getConfig()
  if (!config) return response.status(503).json({ error: 'Login não configurado no servidor.' })
  if (!hasValidSession(request, config)) {
    return response.status(401).json({ error: 'Sessão expirada. Entre novamente.' })
  }
  next()
}

export const authController = {
  login(request, response) {
    const config = getConfig()
    if (!config) return response.status(503).json({ error: 'Login não configurado no servidor.' })

    const address = clientAddress(request)
    const record = failures.get(address)
    if (record && record.until <= Date.now()) failures.delete(address)
    const attempts = failures.get(address)?.count || 0
    if (attempts >= MAX_FAILURES) {
      return response.status(429).json({ error: 'Muitas tentativas. Aguarde 15 minutos.' })
    }

    const { username, password } = request.body || {}
    const validInput = typeof username === 'string' && typeof password === 'string'
    const passwordOk = validInput && passwordMatches(password, config.passwordHash)
    if (!passwordOk || !safeEqual(username, config.username)) {
      failures.set(address, { count: attempts + 1, until: Date.now() + BLOCK_MS })
      return response.status(401).json({ error: 'Usuário ou senha incorretos.' })
    }

    failures.delete(address)
    const expiresAt = String(Date.now() + SESSION_SECONDS * 1000)
    response.cookie(COOKIE_NAME, `${expiresAt}.${sign(expiresAt, config)}`, {
      ...cookieOptions(),
      maxAge: SESSION_SECONDS * 1000,
    })
    response.status(204).end()
  },

  logout(_request, response) {
    response.clearCookie(COOKIE_NAME, cookieOptions())
    response.status(204).end()
  },

  session(request, response) {
    const config = getConfig()
    if (!config) return response.status(503).json({ error: 'Login não configurado no servidor.' })
    if (!hasValidSession(request, config)) return response.status(401).json({ error: 'Não autenticado.' })
    response.status(204).end()
  },
}
