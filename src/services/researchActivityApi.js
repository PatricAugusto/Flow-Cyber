import { apiFetch } from './apiFetch'

async function request(url, options = {}) {
  const response = await apiFetch(url, options)
  if (!response.ok) {
    const body = await response.json().catch(() => ({}))
    throw new Error(body.error || 'Erro na atividade da pesquisa.')
  }
  if (response.status === 204) return null
  return response.json()
}

export function getResearchActivity(researchId) {
  return request(`/api/researches/${researchId}/activity`)
}

export function addResearchComment(researchId, content) {
  return request(`/api/researches/${researchId}/comments`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content }),
  })
}

export function deleteResearchComment(commentId) {
  return request(`/api/researches/comments/${commentId}`, { method: 'DELETE' })
}

export function uploadResearchAttachment(researchId, file) {
  const formData = new FormData()
  formData.append('file', file)
  return request(`/api/researches/${researchId}/attachments`, {
    method: 'POST',
    body: formData,
  })
}

export function deleteResearchAttachment(attachmentId) {
  return request(`/api/researches/attachments/${attachmentId}`, { method: 'DELETE' })
}
