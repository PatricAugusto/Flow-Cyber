export const SESSION_EXPIRED_EVENT = 'flow:session-expired'

export async function apiFetch(url, options) {
  const response = await fetch(url, options)
  if (response.status === 401) window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT))
  return response
}
