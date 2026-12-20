import { ZoomButton, ZoomControls, ZoomLevel } from '../../styles/mindMapStyles'

export function MindMapZoomControls({ zoom, onChange, onReset }) {
  return (
    <ZoomControls>
      <ZoomButton type="button" aria-label="Diminuir zoom" onClick={() => onChange(Math.max(0.05, zoom - 0.1))}>−</ZoomButton>
      <ZoomLevel>{Math.round(zoom * 100)}%</ZoomLevel>
      <ZoomButton type="button" aria-label="Aumentar zoom" onClick={() => onChange(Math.min(2.5, zoom + 0.1))}>+</ZoomButton>
      <ZoomButton type="button" aria-label="Resetar zoom" onClick={onReset}>⌾</ZoomButton>
    </ZoomControls>
  )
}
