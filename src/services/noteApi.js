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

export function getNotes(boardId) {
  return request(`/api/notes?boardId=${encodeURIComponent(boardId)}`)
}

export function createNote(payload) {
  return request('/api/notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function updateNote(id, payload) {
  return request(`/api/notes/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function deleteNote(id) {
  return request(`/api/notes/${id}`, { method: 'DELETE' })
}
