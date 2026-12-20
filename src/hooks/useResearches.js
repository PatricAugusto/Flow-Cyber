import { useEffect, useState } from 'react'
import { createResearch, deleteResearch, getResearches, updateResearch } from '../services/researchApi'

export function useResearches(boardId) {
  const [researches, setResearches] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!boardId) return
    setLoading(true)
    getResearches(boardId)
      .then(setResearches)
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [boardId])

  async function addResearch(payload) {
    const created = await createResearch(payload)
    setResearches((current) => [created, ...current])
    return created
  }

  async function editResearch(id, payload) {
    const updated = await updateResearch(id, payload)
    setResearches((current) => current.map((research) =>
      research.id === id ? updated : research,
    ))
    return updated
  }

  async function moveResearch(id, status) {
    const previous = researches
    setResearches((current) => current.map((research) =>
      research.id === id ? { ...research, status } : research,
    ))

    try {
      await updateResearch(id, { status })
    } catch (requestError) {
      setResearches(previous)
      throw requestError
    }
  }

  async function removeResearch(id) {
    await deleteResearch(id)
    setResearches((current) => current.filter((research) => research.id !== id))
  }

  return { researches, loading, error, addResearch, editResearch, moveResearch, removeResearch }
}
