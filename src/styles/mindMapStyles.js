import styled from 'styled-components'

export const Workspace = styled.section`
  width: 100%;
  height: calc(100dvh - 58px);
  min-height: 760px;
  position: relative;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 10px;
  background:
    linear-gradient(rgba(143, 160, 181, 0.055) 1px, transparent 1px),
    linear-gradient(90deg, rgba(143, 160, 181, 0.055) 1px, transparent 1px),
    ${({ theme }) => theme.colors.bg.surface};
  background-size: 28px 28px;
  @media (max-width: 620px) {
    height: calc(100dvh - 64px);
    min-height: 700px;
  }
`

export const Toolbar = styled.div`
  position: absolute;
  z-index: 4;
  top: 14px;
  left: 14px;
  display: flex;
  gap: 8px;
  @media (max-width: 620px) { top: 10px; left: 10px; }
`

export const ToolButton = styled.button`
  height: 38px;
  padding: 0 12px;
  border: 1px solid ${(p) => p.$active ? p.theme.colors.cyan.border : p.theme.colors.line.subtle};
  border-radius: 8px;
  background: ${(p) => p.$active ? p.theme.colors.cyan.tint : p.theme.colors.bg.elevated};
  color: ${(p) => p.$active ? p.theme.colors.cyan[300] : p.theme.colors.text.primary};
  font-size: 12px;
  font-weight: 800;
  cursor: pointer;
  &:disabled {
    opacity: 0.62;
    cursor: wait;
  }
`

export const MapSwitcher = styled.div`
  position: absolute;
  z-index: 4;
  top: 14px;
  right: 14px;
  display: flex;
  gap: 8px;
  @media (max-width: 900px) {
    top: 60px;
    left: 14px;
    right: 14px;
    flex-wrap: wrap;
  }
`

export const MapSelect = styled.select`
  height: 38px;
  min-width: 180px;
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.bg.elevated};
  color: ${({ theme }) => theme.colors.text.primary};
  padding: 0 10px;
  @media (max-width: 620px) { min-width: 140px; max-width: 150px; }
`

export const MapNameInput = styled.input`
  height: 38px;
  width: 160px;
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.bg.elevated};
  color: ${({ theme }) => theme.colors.text.primary};
  padding: 0 10px;
  @media (max-width: 620px) { width: 120px; }
`

export const ZoomControls = styled.div`
  position: absolute;
  z-index: 6;
  bottom: 14px;
  left: 14px;
  display: flex;
  align-items: center;
  gap: 6px;
`

export const ZoomButton = styled.button`
  width: 38px;
  height: 38px;
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.bg.elevated};
  color: ${({ theme }) => theme.colors.text.primary};
  cursor: pointer;
`

export const ZoomLevel = styled.span`
  min-width: 54px;
  text-align: center;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 11px;
`

export const Viewport = styled.div`
  position: absolute;
  inset: 0;
  cursor: ${(p) => p.$connecting ? 'crosshair' : p.$panning ? 'grabbing' : 'grab'};
  touch-action: none;
`

export const Canvas = styled.div`
  position: absolute;
  left: 50%;
  top: 50%;
  width: 1920px;
  height: 2400px;
  margin-left: -960px;
  margin-top: -1200px;
`

export const Node = styled.div`
  position: absolute;
  z-index: 2;
  width: fit-content;
  min-width: 112px;
  max-width: 260px;
  min-height: 58px;
  padding: 12px 16px 12px 20px;
  transform: translate(-50%, -50%);
  border: 2px solid ${(p) => p.$color}${(p) => p.$selected ? '' : 'B3'};
  border-radius: 10px 18px 10px 18px;
  background:
    linear-gradient(135deg, ${(p) => p.$color}${(p) => p.$selected ? '59' : '33'}, ${(p) => p.$color}14),
    ${({ theme }) => theme.colors.bg.surface};
  user-select: none;
  touch-action: none;
  cursor: ${(p) => p.$connecting ? 'crosshair' : p.$dragging ? 'grabbing' : 'grab'};
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  box-shadow: ${(p) => p.$selected
    ? `0 0 0 3px ${p.theme.colors.bg.surface}, 0 0 0 5px ${p.theme.colors.text.strong}, 0 0 28px ${p.$color}80`
    : '0 12px 30px rgba(0, 0, 0, 0.22), inset 0 1px 0 rgba(201, 214, 230, 0.08)'};
  @media (max-width: 620px) {
    max-width: 200px;
  }
  &:hover > [role='tooltip'],
  &:focus-visible > [role='tooltip'] {
    opacity: 1;
    visibility: visible;
    transform: translateX(-50%) translateY(0);
  }
  &::before {
    content: '';
    position: absolute;
    left: 8px;
    top: 11px;
    bottom: 11px;
    width: 3px;
    border-radius: 999px;
    background: ${(p) => p.$color};
  }
  &::after {
    content: '';
    position: absolute;
    right: 8px;
    top: 8px;
    width: 4px;
    height: 4px;
    border-radius: 50%;
    background: ${(p) => p.$color};
  }
`

export const NodeTitle = styled.strong`
  display: block;
  width: 100%;
  max-width: 220px;
  color: ${({ theme }) => theme.colors.text.strong};
  font-size: 13px;
  font-weight: 760;
  line-height: 1.35;
  white-space: normal;
  overflow-wrap: anywhere;
  word-break: break-word;
`

export const NodeText = styled.p`
  display: none;
`

export const EdgeLayer = styled.svg`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  overflow: visible;
  z-index: 1;
  pointer-events: none;
`

export const Legend = styled.div`
  position: absolute;
  z-index: 4;
  left: 14px;
  top: 62px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px;
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.bg.elevated};
  pointer-events: none;
  @media (max-width: 900px) { display: none; }
`

export const LegendItem = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: ${({ theme }) => theme.colors.text.primary};
  font-size: 11px;
  &::before {
    content: '';
    width: 10px;
    height: 10px;
    border-radius: 3px;
    background: ${(p) => p.$color};
  }
`

export const Inspector = styled.aside`
  position: absolute;
  z-index: 5;
  right: 14px;
  top: 64px;
  width: 260px;
  padding: 14px;
  border: 1px solid ${({ theme }) => theme.colors.glass.border};
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.glass.fill};
  backdrop-filter: blur(16px);
  max-height: calc(100dvh - 180px);
  overflow-y: auto;
  @media (max-width: 620px) {
    left: 10px;
    right: 10px;
    top: auto;
    bottom: 64px;
    width: auto;
  }
`

export const Field = styled.label`
  display: grid;
  gap: 6px;
  margin-bottom: 10px;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 10px;
  font-weight: 800;
  text-transform: uppercase;
`

export const Input = styled.input`
  width: 100%;
  height: 38px;
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 7px;
  background: ${({ theme }) => theme.colors.bg.canvas};
  color: ${({ theme }) => theme.colors.text.primary};
  padding: 0 10px;
`

export const Select = styled.select`
  width: 100%;
  height: 38px;
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 7px;
  background: ${({ theme }) => theme.colors.bg.canvas};
  color: ${({ theme }) => theme.colors.text.primary};
  padding: 0 10px;
`

export const TextArea = styled.textarea`
  width: 100%;
  min-height: 76px;
  resize: vertical;
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 7px;
  background: ${({ theme }) => theme.colors.bg.canvas};
  color: ${({ theme }) => theme.colors.text.primary};
  padding: 9px 10px;

  &[readonly] {
    cursor: pointer;
  }
`

export const DangerButton = styled.button`
  width: 100%;
  height: 36px;
  border: 1px solid ${({ theme }) => theme.colors.danger.border};
  border-radius: 7px;
  background: ${({ theme }) => theme.colors.danger.tint};
  color: ${({ theme }) => theme.colors.danger.base};
  font-weight: 800;
  cursor: pointer;
`

export const SubtitleFallback = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.secondary};
`
