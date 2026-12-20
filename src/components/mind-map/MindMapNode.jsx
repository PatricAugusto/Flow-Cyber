import { Node, NodeText, NodeTitle } from '../../styles/mindMapStyles'
import { useEffect, useRef } from 'react'
import { MindMapTooltip } from './MindMapTooltip'

export function MindMapNode({
  node,
  selected,
  connecting = false,
  dragging = false,
  onPointerDown,
  onOpenDetails,
  onSizeChange,
}) {
  const nodeRef = useRef(null)

  useEffect(() => {
    if (!nodeRef.current || !onSizeChange) return

    const element = nodeRef.current
    const reportSize = () => {
      const rect = element.getBoundingClientRect()
      onSizeChange(node.id, rect.width, rect.height)
    }

    reportSize()
    const observer = new ResizeObserver(reportSize)
    observer.observe(element)
    return () => observer.disconnect()
  }, [node.id, node.title, onSizeChange])

  return (
    <Node
      ref={nodeRef}
      $selected={selected}
      $connecting={connecting}
      $dragging={dragging}
      $hideTooltip={dragging || connecting}
      tabIndex={0}
      aria-label={`${node.title}${node.description ? `. ${node.description}` : ''}`}
      style={{ left: node.x, top: node.y }}
      onPointerDown={(event) => onPointerDown(event, node)}
      onDoubleClick={(event) => {
        event.stopPropagation()
        onOpenDetails?.()
      }}
    >
      <NodeTitle>{node.title}</NodeTitle>
      <NodeText>{node.description}</NodeText>
      {!dragging && !connecting && (
        <MindMapTooltip
          title={node.title}
          description={node.description}
          summary={node.summary}
          tags={node.tags}
          severity={node.severity}
          status={node.status}
        />
      )}
    </Node>
  )
}
