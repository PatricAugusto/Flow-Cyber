import { useEffect, useRef, useState } from 'react'
import { createDossier, deleteDossier, getDossiers, saveDossier } from '../services/dossierApi'

export function useDossiers(boardId) {
  const [state, setState] = useState({ boardId: null, items: [] })
  const [error, setError] = useState(null)
  const queue = useRef(Promise.resolve())

  useEffect(() => {
    if (!boardId) return
    let ignore = false
    getDossiers(boardId)
      .then((items) => !ignore && setState({ boardId, items }))
      .catch((requestError) => !ignore && setError(requestError.message))
    return () => { ignore = true }
  }, [boardId])

  const setItems = (update) => setState((current) => ({ ...current, items: update(current.items) }))

  async function add(payload) {
    setError(null)
    try {
      const created = await createDossier({ ...payload, boardId })
      setItems((items) => [...items, created])
      return created
    } catch (requestError) {
      setError(requestError.message)
      return null
    }
  }

  // Atualiza a tela na hora e grava em fila, para uma gravação antiga não sobrescrever a nova.
  function update(dossier) {
    setItems((items) => items.map((item) => (item.id === dossier.id ? dossier : item)))
    queue.current = queue.current
      .then(() => saveDossier(dossier.id, { name: dossier.name, blocks: dossier.blocks }))
      .then(() => setError(null))
      .catch((requestError) => setError(`Alteração não salva: ${requestError.message}`))
  }

  async function remove(id) {
    setError(null)
    try {
      await queue.current
      await deleteDossier(id)
      setItems((items) => items.filter((item) => item.id !== id))
    } catch (requestError) {
      setError(requestError.message)
    }
  }

  return { dossiers: state.items, loading: state.boardId !== boardId && !error, error, add, update, remove }
}
