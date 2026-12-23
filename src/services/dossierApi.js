import { apiFetch } from './apiFetch'

async function request(url, method = 'GET', payload) {
  const response = await apiFetch(url, {
    method,
    headers: payload ? { 'Content-Type': 'application/json' } : {},
    body: payload ? JSON.stringify(payload) : undefined,
  })
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.error || 'Erro na comunicação com o servidor.')
  }
  if (response.status === 204) return null
  return response.json()
}

export const getDossiers = (boardId) => request(`/api/dossiers?boardId=${encodeURIComponent(boardId)}`)
export const createDossier = (payload) => request('/api/dossiers', 'POST', payload)
export const saveDossier = (id, payload) => request(`/api/dossiers/${id}`, 'PUT', payload)
export const deleteDossier = (id) => request(`/api/dossiers/${id}`, 'DELETE')
