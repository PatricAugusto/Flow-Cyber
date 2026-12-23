import { apiFetch } from './apiFetch'

async function request(url, options = {}) {
  const response = await apiFetch(url, {
    ...options,
    headers: options.headers || {},
  })
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.error || 'Erro na comunicação com o servidor.')
  }
  if (response.status === 204) return null
  return response.json()
}

export function getBoards() {
  return request('/api/boards')
}

export function createBoard(payload) {
  return request('/api/boards', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function deleteBoard(id) {
  return request(`/api/boards/${id}`, { method: 'DELETE' })
}
