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

export function getResearches(boardId) {
  const query = boardId ? `?boardId=${encodeURIComponent(boardId)}` : ''
  return request(`/api/researches${query}`)
}

export function createResearch(payload) {
  return request('/api/researches', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function updateResearch(id, payload) {
  return request(`/api/researches/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
}

export function deleteResearch(id) {
  return request(`/api/researches/${id}`, { method: 'DELETE' })
}
