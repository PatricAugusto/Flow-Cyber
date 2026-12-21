import { useTheme } from 'styled-components'
import { LEVEL_NAMES } from '../../constants/mindMap'
import { Legend, LegendItem } from '../../styles/mindMapStyles'
import { getLevelColor } from '../../utils/mindMapLevels'

export function MindMapLegend({ levels }) {
  const theme = useTheme()
  const present = [...new Set(Object.values(levels))].sort((a, b) => a - b)
  if (present.length === 0) return null

  return (
    <Legend aria-label="Cores por nível">
      {present.map((level) => (
        <LegendItem key={level} $color={getLevelColor(theme, level)}>
          {LEVEL_NAMES[level] || `Nível ${level + 1}`}
        </LegendItem>
      ))}
    </Legend>
  )
}
