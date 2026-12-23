import { useEffect, useRef, useState } from 'react'
import { createMindMap, deleteMindMap, getMindMaps, renameMindMap, saveMindMap } from '../services/mindMapApi'

export function useMindMap(boardId) {
  const [maps, setMaps] = useState([])
  const [activeMapId, setActiveMapId] = useState(null)
  const [nodes, setNodes] = useState([])
  const [edges, setEdges] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const saveTimer = useRef(null)

  useEffect(() => {
    if (!boardId) {
      setMaps([])
      setActiveMapId(null)
      setNodes([])
      setEdges([])
      setLoading(false)
      return
    }
    setLoading(true)
    getMindMaps(boardId)
      .then(async (items) => {
        let available = items
        if (available.length === 0) {
          available = [await createMindMap(boardId, 'Mapa principal')]
        }
        setMaps(available)
        setActiveMapId((current) => available.some((item) => item.id === current) ? current : available[0].id)
        setNodes(available[0].content.nodes || [])
        setEdges(available[0].content.edges || [])
      })
      .catch((requestError) => setError(requestError.message))
      .finally(() => setLoading(false))

    return () => window.clearTimeout(saveTimer.current)
  }, [boardId])

  useEffect(() => {
    const active = maps.find((map) => map.id === activeMapId)
    if (active) {
      setNodes(active.content.nodes || [])
      setEdges(active.content.edges || [])
    }
  }, [activeMapId, maps])

  function persist(nextNodes = nodes, nextEdges = edges) {
    window.clearTimeout(saveTimer.current)
    saveTimer.current = window.setTimeout(() => {
      saveMindMap(activeMapId, { nodes: nextNodes, edges: nextEdges }).catch((requestError) => {
        setError(requestError.message)
      })
    }, 180)
  }

  function updateNodes(nextNodes) {
    setNodes(nextNodes)
    setMaps((current) => current.map((map) =>
      map.id === activeMapId
        ? { ...map, content: { nodes: nextNodes, edges } }
        : map,
    ))
    persist(nextNodes, edges)
  }

  function updateEdges(nextEdges) {
    setEdges(nextEdges)
    setMaps((current) => current.map((map) =>
      map.id === activeMapId
        ? { ...map, content: { nodes, edges: nextEdges } }
        : map,
    ))
    persist(nodes, nextEdges)
  }

  function updateContent(nextNodes, nextEdges) {
    setNodes(nextNodes)
    setEdges(nextEdges)
    setMaps((current) => current.map((map) =>
      map.id === activeMapId
        ? { ...map, content: { nodes: nextNodes, edges: nextEdges } }
        : map,
    ))
    persist(nextNodes, nextEdges)
  }

  function removeNode(nodeId) {
    if (!nodeId) return

    const nextNodes = nodes.filter((node) => node.id !== nodeId)
    const nextEdges = edges.filter((edge) =>
      edge.source !== nodeId && edge.target !== nodeId,
    )

    setNodes(nextNodes)
    setEdges(nextEdges)
    setMaps((current) => current.map((map) =>
      map.id === activeMapId
        ? { ...map, content: { nodes: nextNodes, edges: nextEdges } }
        : map,
    ))
    persist(nextNodes, nextEdges)
  }

  async function addMap(name) {
    const created = await createMindMap(boardId, name)
    setMaps((current) => [...current, created])
    setActiveMapId(created.id)
    setNodes([])
    setEdges([])
    setError(null)
    return created
  }

  async function renameMap(id, name) {
    const renamed = await renameMindMap(id, name)
    // Só o nome é atualizado: o conteúdo local pode ter edições ainda não salvas.
    setMaps((current) => current.map((map) =>
      map.id === id ? { ...map, name: renamed.name } : map,
    ))
    setError(null)
  }

  async function removeMap(id) {
    if (maps.length <= 1) {
      throw new Error('É necessário manter pelo menos um mapa mental.')
    }

    await deleteMindMap(id)
    const remaining = maps.filter((map) => map.id !== id)
    setMaps(remaining)
    setError(null)

    if (activeMapId === id) {
      const nextActive = remaining[0]
      setActiveMapId(nextActive?.id || null)
      setNodes(nextActive?.content.nodes || [])
      setEdges(nextActive?.content.edges || [])
    }
  }

  return { maps, activeMapId, setActiveMapId, addMap, renameMap, removeMap, removeNode, nodes, edges, setNodes: updateNodes, setEdges: updateEdges, updateContent, loading, error }
}
