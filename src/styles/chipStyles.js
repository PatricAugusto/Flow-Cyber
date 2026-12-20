import styled from 'styled-components'

export const ChipStatus = styled.span`
  display: inline-flex;
  align-items: center;
  min-height: 26px;
  border-radius: 999px;
  padding: 4px 10px;
  background: ${(p) => p.$tone === 'success'
    ? p.theme.colors.success.tint
    : p.$tone === 'warning'
      ? p.theme.colors.warning.tint
      : p.theme.colors.info.tint};
  border: 1px solid ${(p) => p.$tone === 'success'
    ? p.theme.colors.success.border
    : p.$tone === 'warning'
      ? p.theme.colors.warning.border
      : p.theme.colors.info.border};
  color: ${(p) => p.$tone === 'success'
    ? p.theme.colors.success.base
    : p.$tone === 'warning'
      ? p.theme.colors.warning.base
      : p.theme.colors.info.base};
  font-size: 9px;
  font-weight: 850;
  letter-spacing: 0.35px;
  text-transform: uppercase;
`

export const ChipProgress = styled.div`
  height: 7px;
  border-radius: 999px;
  background: ${({ theme }) => theme.colors.line.subtle};
  overflow: hidden;
`

export const ChipProgressFill = styled.span`
  display: block;
  width: ${(p) => p.$progress}%;
  height: 100%;
  border-radius: inherit;
  background: ${({ theme }) => theme.colors.cyan[300]};
  box-shadow: 0 0 10px rgba(140, 248, 227, 0.42);
`

export const ChipAvatarGroup = styled.div`
  display: flex;
  align-items: center;
`

export const ChipAvatar = styled.span`
  width: 28px;
  height: 28px;
  margin-left: -7px;
  border: 2px solid ${({ theme }) => theme.colors.bg.elevated};
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.bg.surface};
  color: ${({ theme }) => theme.colors.text.primary};
  display: grid;
  place-items: center;
  font-size: 8px;
  font-weight: 850;
  &:first-child { margin-left: 0; }
`
