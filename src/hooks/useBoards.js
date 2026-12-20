import { useEffect, useState } from 'react'
import { createBoard, deleteBoard, getBoards } from '../services/boardApi'

export function useBoards() {
  const [boards, setBoards] = useState([])
  const [activeBoardId, setActiveBoardId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getBoards()
      .then((items) => {
        setBoards(items)
        setActiveBoardId(items[0]?.id || null)
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))
  }, [])

  async function addBoard(payload) {
    const created = await createBoard(payload)
    setBoards((current) => [...current, created])
    setActiveBoardId(created.id)
    return created
  }

  async function removeBoard(id) {
    await deleteBoard(id)
    setBoards((current) => {
      const remaining = current.filter((board) => board.id !== id)
      if (activeBoardId === id) {
        setActiveBoardId(remaining[0]?.id || null)
      }
      return remaining
    })
  }

  return { boards, activeBoardId, setActiveBoardId, loading, error, addBoard, removeBoard }
}
