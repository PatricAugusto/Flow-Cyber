import { Node, NodeText, NodeTitle } from '../../styles/mindMapStyles'
import { useEffect, useRef } from 'react'
import { useTheme } from 'styled-components'
import { getLevelColor } from '../../utils/mindMapLevels'
import { MindMapTooltip } from './MindMapTooltip'

export function MindMapNode({
  node,
  level,
  selected,
  connecting = false,
  dragging = false,
  onPointerDown,
  onOpenDetails,
  onSizeChange,
}) {
  const nodeRef = useRef(null)
  const theme = useTheme()

  useEffect(() => {
    if (!nodeRef.current || !onSizeChange) return

    const element = nodeRef.current
    const reportSize = () => {
      // offset* ignora o zoom aplicado ao Canvas
      onSizeChange(node.id, element.offsetWidth, element.offsetHeight)
    }

    reportSize()
    const observer = new ResizeObserver(reportSize)
    observer.observe(element)
    return () => observer.disconnect()
  }, [node.id, node.title, onSizeChange])

  return (
    <Node
      ref={nodeRef}
      $color={getLevelColor(theme, level)}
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
