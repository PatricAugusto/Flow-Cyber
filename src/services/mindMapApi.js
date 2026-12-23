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

export function getMindMaps(boardId) {
  return request(`/api/mind-maps/boards/${boardId}`)
}

export function createMindMap(boardId, name) {
  return request(`/api/mind-maps/boards/${boardId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  })
}

export function saveMindMap(mapId, content) {
  return request(`/api/mind-maps/${mapId}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(content),
  })
}

export function renameMindMap(mapId, name) {
  return request(`/api/mind-maps/${mapId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name }),
  })
}

export function deleteMindMap(mapId) {
  return request(`/api/mind-maps/${mapId}`, { method: 'DELETE' })
}
