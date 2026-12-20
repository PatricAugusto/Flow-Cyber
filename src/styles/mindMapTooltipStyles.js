import styled from 'styled-components'

export const Tooltip = styled.div`
  position: absolute;
  z-index: 20;
  left: 50%;
  bottom: calc(100% + 10px);
  transform: translateX(-50%) translateY(4px);
  width: max-content;
  max-width: 280px;
  padding: 11px 12px;
  border: 1px solid ${({ theme }) => theme.colors.glass.highlight};
  border-top-color: ${({ theme }) => theme.colors.glass.highlight};
  border-radius: 10px;
  background: rgba(27, 35, 46, 0.96);
  backdrop-filter: blur(16px);
  box-shadow: 0 14px 34px rgba(0, 0, 0, 0.34);
  opacity: 0;
  visibility: hidden;
  pointer-events: none;
  transition: opacity 140ms ease, transform 140ms ease, visibility 140ms ease;
`

export const TooltipTitle = styled.strong`
  display: block;
  margin-bottom: 4px;
  color: ${({ theme }) => theme.colors.text.strong};
  font-size: 12px;
  line-height: 1.25;
`

export const TooltipDescription = styled.p`
  margin: 0;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 11px;
  line-height: 1.45;
  overflow-wrap: anywhere;
`

export const TooltipMeta = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: 8px;

  span {
    min-height: 20px;
    display: inline-flex;
    align-items: center;
    border: 1px solid ${({ theme }) => theme.colors.line.subtle};
    border-radius: 999px;
    padding: 2px 7px;
    color: ${({ theme }) => theme.colors.text.secondary};
    background: ${({ theme }) => theme.colors.bg.elevated};
    font-size: 9px;
  }
`
