import { useEffect, useRef, useState } from 'react'
import { useMindMap } from '../hooks/useMindMap'
import {
  Canvas,
  SubtitleFallback,
  Workspace,
} from '../styles/mindMapStyles'
import { MindMapToolbar } from './mind-map/MindMapToolbar'
import { MindMapMapSwitcher } from './mind-map/MindMapMapSwitcher'
import { MindMapInspector } from './mind-map/MindMapInspector'
import { MindMapZoomControls } from './mind-map/MindMapZoomControls'
import { MindMapNode } from './mind-map/MindMapNode'
import { MindMapEdges } from './mind-map/MindMapEdges'

export function MindMap({ boardId }) {
  const {
    maps,
    activeMapId,
    setActiveMapId,
    addMap,
    removeMap,
    nodes,
    edges,
    setNodes,
    setEdges,
    updateContent,
    removeNode,
    loading,
  } = useMindMap(boardId)
  const [selectedId, setSelectedId] = useState(null)
  const [connecting, setConnecting] = useState(false)
  const [connectionSource, setConnectionSource] = useState(null)
  const [zoom, setZoom] = useState(1)
  const [newMapName, setNewMapName] = useState('')
  const [panOffset, setPanOffset] = useState({ x: 0, y: 0 })
  const [panning, setPanning] = useState(false)
  const [draggingId, setDraggingId] = useState(null)
  const [readingCard, setReadingCard] = useState(false)
  const [nodeSizes, setNodeSizes] = useState({})
  const dragRef = useRef(null)
  const canvasRef = useRef(null)
  const connectionSourceRef = useRef(null)
  const panRef = useRef(null)

  useEffect(() => {
    function closeInspector(event) {
      if (event.key === 'Escape') {
        setSelectedId(null)
        setConnecting(false)
        setConnectionSource(null)
        connectionSourceRef.current = null
      }
    }
    window.addEventListener('keydown', closeInspector)
    return () => window.removeEventListener('keydown', closeInspector)
  }, [])

  function addNode() {
    const id = `node-${Date.now()}`
    const rootCandidates = nodes.filter((node) =>
      !edges.some((edge) => edge.target === node.id),
    )
    const referenceNode = selectedId
      ? nodes.find((node) => node.id === selectedId) || rootCandidates[0] || null
      : rootCandidates[0] || null

    const siblings = referenceNode
      ? edges
          .filter((edge) => edge.source === referenceNode.id)
          .map((edge) => nodes.find((node) => node.id === edge.target))
          .filter(Boolean)
      : []

    const baseX = referenceNode?.x ?? 960
    const baseY = referenceNode?.y ?? 800
    const x = Math.max(120, Math.min(1800, baseX + 220))
    const y = Math.max(80, Math.min(2320, baseY + siblings.length * 110))

    const nextNodes = [
      ...nodes,
      {
        id,
        title: 'Nova ideia',
        description: 'Descreva esta ideia',
        summary: '',
        details: '',
        source: '',
        tags: [],
        severity: 'medium',
        status: 'draft',
        parentId: referenceNode?.id || '',
        x,
        y,
      },
    ]
    setNodes(nextNodes)
    if (referenceNode) {
      const nextEdges = [
        ...edges,
        {
          id: `edge-${id}`,
          source: referenceNode.id,
          target: id,
        },
      ]
      setEdges(nextEdges)
      updateContent(nextNodes, nextEdges)
    } else {
      setNodes(nextNodes)
    }
    dragRef.current.lastNodes = nextNodes
    setSelectedId(id)
  }

  function updateSelected(field, value) {
    const nextNodes = nodes.map((node) =>
      node.id === selectedId ? { ...node, [field]: value } : node,
    )
    setNodes(nextNodes)

    if (field === 'parentId') {
      const parentId = value
      const parentExists = nodes.some((node) => node.id === parentId)

      function wouldCreateCycle(candidateId) {
        const visited = new Set()
        let frontier = [selectedId]

        while (frontier.length) {
          const current = frontier.pop()
          if (visited.has(current)) continue
          visited.add(current)
          if (current === candidateId) return true

          edges
            .filter((edge) => edge.source === current)
            .forEach((edge) => frontier.push(edge.target))
        }
        return false
      }

      if (parentId && parentExists && parentId !== selectedId && !wouldCreateCycle(parentId)) {
        const nextEdges = edges.filter((edge) => edge.target !== selectedId)
        const alreadyExists = nextEdges.some((edge) =>
          edge.source === parentId && edge.target === selectedId,
        )
        const updatedEdges = alreadyExists
          ? nextEdges
          : [
              ...nextEdges,
              {
                id: `edge-${Date.now()}`,
                source: parentId,
                target: selectedId,
              },
            ]
        updateContent(nextNodes, updatedEdges)
      } else if (!parentId) {
        const updatedEdges = edges.filter((edge) => edge.target !== selectedId)
        updateContent(nextNodes, updatedEdges)
      } else {
        setNodes(nextNodes)
      }
    }
  }

  function deleteSelected() {
    if (!selectedId) return
    removeNode(selectedId)
    setSelectedId(null)
    setConnectionSource(null)
    connectionSourceRef.current = null
    setConnecting(false)
  }

  function handleNodePointerDown(event, node) {
    event.stopPropagation()
    setSelectedId(node.id)
    
    if (connecting) {
      if (!connectionSourceRef.current) {
        connectionSourceRef.current = node.id
        setConnectionSource(node.id)
        return
      }

      if (connectionSourceRef.current !== node.id) {
        const exists = edges.some((edge) =>
          (edge.source === connectionSourceRef.current && edge.target === node.id) ||
          (edge.target === connectionSourceRef.current && edge.source === node.id),
        )
        if (!exists) {
          setEdges([
            ...edges,
            {
              id: `edge-${Date.now()}`,
              source: connectionSourceRef.current,
              target: node.id,
            },
          ])
        }
        setConnectionSource(null)
        connectionSourceRef.current = null
        setConnecting(false)
      } else {
        setConnectionSource(null)
        connectionSourceRef.current = null
        setConnecting(false)
      }
      return
    }

    setDraggingId(node.id)
    const rect = canvasRef.current.getBoundingClientRect()
    dragRef.current = {
      id: node.id,
      offsetX: ((event.clientX - rect.left) - panOffset.x) / zoom - node.x,
      offsetY: ((event.clientY - rect.top) - panOffset.y) / zoom - node.y,
    }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event) {
    if (panRef.current) {
      const nextX = panRef.current.startX + event.clientX - panRef.current.pointerX
      const nextY = panRef.current.startY + event.clientY - panRef.current.pointerY
      setPanOffset({ x: nextX, y: nextY })
      return
    }

    if (!dragRef.current) return
    const rect = canvasRef.current.getBoundingClientRect()
    const drag = dragRef.current
    const size = nodeSizes[drag.id] || { width: 170, height: 58 }
    const marginX = size.width / 2
    const marginY = size.height / 2
    const draggedNode = nodes.find((node) => node.id === drag.id)
    if (!draggedNode) return

    const nextRootX = Math.max(marginX, Math.min(1920 - marginX, ((event.clientX - rect.left) - panOffset.x) / zoom - drag.offsetX))
    const nextRootY = Math.max(marginY, Math.min(2400 - marginY, ((event.clientY - rect.top) - panOffset.y) / zoom - drag.offsetY))
    const deltaX = nextRootX - draggedNode.x
    const deltaY = nextRootY - draggedNode.y
    const descendantIds = getDescendantIds(drag.id)
    const nextNodes = nodes.map((node) =>
      descendantIds.has(node.id)
        ? {
            ...node,
            x: Math.max(nodeSizes[node.id]?.width / 2 || marginX, Math.min(1920 - (nodeSizes[node.id]?.width / 2 || marginX), node.x + deltaX)),
            y: Math.max(nodeSizes[node.id]?.height / 2 || marginY, Math.min(2400 - (nodeSizes[node.id]?.height / 2 || marginY), node.y + deltaY)),
          }
        : node,
    )

    setNodes(nextNodes)
  }

  function handlePointerUp() {
    if (dragRef.current) {
      const nextNodes = dragRef.current.lastNodes
      if (nextNodes) {
        setNodes(nextNodes)
      }
    }
    dragRef.current = null
    panRef.current = null
    setPanning(false)
    setDraggingId(null)
  }

  function getDescendantIds(rootId) {
    const descendants = new Set([rootId])
    let changed = true

    while (changed) {
      changed = false
      edges.forEach((edge) => {
        if (descendants.has(edge.source) && !descendants.has(edge.target)) {
          descendants.add(edge.target)
          changed = true
        }
      })
    }

    return descendants
  }

  const selected = nodes.find((node) => node.id === selectedId)

  if (loading) return <SubtitleFallback>Carregando mapa mental...</SubtitleFallback>

  return (
    <Workspace>
      <MindMapToolbar
        connecting={connecting}
        connectionSource={connectionSource}
        onAddNode={addNode}
        onToggleConnection={() => {
          setConnecting((current) => {
            const next = !current
            if (!next) {
              setConnectionSource(null)
              connectionSourceRef.current = null
            } else {
              setConnectionSource(null)
              connectionSourceRef.current = null
            }
            return next
          })
        }}
      />
      <MindMapMapSwitcher
        maps={maps}
        activeMapId={activeMapId}
        onSelect={setActiveMapId}
        newMapName={newMapName}
        onNewMapNameChange={setNewMapName}
        onCreate={(name) => addMap(name)}
        onDelete={() => removeMap(activeMapId)}
      />
      <MindMapInspector
        selected={selected}
        nodes={nodes}
        edges={edges}
        onChange={updateSelected}
        onDelete={deleteSelected}
        readingCard={readingCard}
        onReadingCardChange={setReadingCard}
      />
      <MindMapZoomControls
        zoom={zoom}
        onChange={setZoom}
        onReset={() => {
          setZoom(1)
          setPanOffset({ x: 0, y: 0 })
        }}
      />
      <Canvas
        ref={canvasRef}
        $connecting={connecting}
        $panning={panning}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerDown={(event) => {
          if (event.target === event.currentTarget) {
            setSelectedId(null)
            if (!connecting) {
              panRef.current = {
                startX: panOffset.x,
                startY: panOffset.y,
                pointerX: event.clientX,
                pointerY: event.clientY,
              }
              setPanning(true)
              event.currentTarget.setPointerCapture(event.pointerId)
            }
          }
        }}
        onWheel={(event) => {
          event.preventDefault()
          setZoom((current) => Math.max(0.05, Math.min(2.5, Number((current + (event.deltaY < 0 ? 0.1 : -0.1)).toFixed(2)))))
        }}
        style={{
          transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`,
          transformOrigin: 'center',
        }}
      >
        <MindMapEdges
          nodes={nodes}
          edges={edges}
        />
        {nodes.map((node) => (
          <MindMapNode
            key={node.id}
            node={node}
            selected={selectedId === node.id}
            connecting={connecting}
            dragging={draggingId === node.id}
            onPointerDown={handleNodePointerDown}
            onOpenDetails={() => {
              setSelectedId(node.id)
              setReadingCard(true)
            }}
            onSizeChange={(id, width, height) => {
              setNodeSizes((current) => {
                if (current[id]?.width === width && current[id]?.height === height) return current
                return { ...current, [id]: { width, height } }
              })
            }}
          />
        ))}
      </Canvas>
    </Workspace>
  )
}

