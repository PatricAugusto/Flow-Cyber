import { useTheme } from 'styled-components'
import { getLevelColor } from '../../utils/mindMapLevels'
import { EdgeLayer } from '../../styles/mindMapStyles'

export function MindMapEdges({ nodes, edges, levels }) {
  const theme = useTheme()
  const childrenByParent = edges.reduce((groups, edge) => {
    if (!groups[edge.source]) groups[edge.source] = []
    groups[edge.source].push(edge)
    return groups
  }, {})

  return (
    <EdgeLayer>
      {edges.map((edge, edgeIndex) => {
        const source = nodes.find((node) => node.id === edge.source)
        const target = nodes.find((node) => node.id === edge.target)
        if (!source || !target) return null

        const sx = source.x
        const sy = source.y
        const tx = target.x
        const ty = target.y
        const siblings = childrenByParent[edge.source] || []
        const siblingIndex = siblings.findIndex((item) => item.id === edge.id)
        const siblingOffset = siblings.length > 1
          ? (siblingIndex - (siblings.length - 1) / 2) * 18
          : 0
        const horizontalDelta = tx - sx
        const verticalDelta = ty - sy
        const sourceToRight = horizontalDelta >= 0
        const sourceWidth = 85
        const targetWidth = 85
        const startX = sx + (sourceToRight ? sourceWidth : -sourceWidth)
        const endX = tx + (sourceToRight ? -targetWidth : targetWidth)
        const bendOffset = 24 + (edgeIndex % 5) * 10
        const firstBendX = startX + (sourceToRight ? bendOffset : -bendOffset)
        const secondBendX = endX + (sourceToRight ? -bendOffset : bendOffset)
        const midY = sy + verticalDelta * 0.5 + siblingOffset
        const path = horizontalDelta !== 0
          ? `M ${startX} ${sy} L ${firstBendX} ${sy} L ${firstBendX} ${midY} L ${secondBendX} ${midY} L ${secondBendX} ${ty} L ${endX} ${ty}`
          : `M ${sx} ${sy} L ${sx} ${midY} L ${tx} ${midY} L ${tx} ${ty}`

        const sourceColor = getLevelColor(theme, levels[source.id])
        const targetColor = getLevelColor(theme, levels[target.id])

        return (
          <g key={edge.id}>
            <path
              d={path}
              stroke={sourceColor}
              strokeOpacity="0.6"
              strokeWidth="2"
              fill="none"
            />
            <circle cx={startX} cy={sy} r="3" fill={sourceColor} />
            <circle cx={endX} cy={ty} r="3" fill={targetColor} />
          </g>
        )
      })}
    </EdgeLayer>
  )
}
