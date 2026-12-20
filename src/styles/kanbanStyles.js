import styled from 'styled-components'

export const Board = styled.section`
  display: grid;
  grid-template-columns: repeat(4, minmax(240px, 1fr));
  gap: 18px;
  overflow-x: auto;
  padding-bottom: 8px;
  @media (max-width: 1120px) { grid-template-columns: repeat(4, minmax(260px, 1fr)); }
  @media (max-width: 620px) {
    grid-template-columns: repeat(4, minmax(260px, calc(84vw - 32px)));
    margin-right: -24px;
  }
`

export const Column = styled.section`
  min-height: 540px;
  background: ${(p) => p.$isOver ? 'rgba(69, 240, 184, 0.055)' : 'rgba(14, 17, 23, 0.92)'};
  border: 1px solid ${(p) => p.$isOver ? 'rgba(69, 240, 184, 0.55)' : '#20252f'};
  border-radius: 12px;
  padding: 14px;
  position: relative;
  transition: border-color 120ms, background 120ms;
  &::before {
    content: '';
    position: absolute;
    left: 14px;
    right: 14px;
    top: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(155, 170, 190, 0.16), transparent);
  }
`

export const ColumnHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 42px;
  padding: 0 2px 12px;
`

export const ColumnTitle = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
`

export const Dot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 2px;
  background: ${(p) => p.$color};
  box-shadow: 0 0 12px ${(p) => p.$color};
`

export const Count = styled.span`
  min-width: 24px;
  height: 24px;
  border-radius: 6px;
  background: #181d26;
  border: 1px solid #262c36;
  display: grid;
  place-items: center;
  color: #8f99a8;
  font-size: 11px;
`

export const Card = styled.article`
  position: relative;
  background: ${({ theme }) => theme.colors.bg.elevated};
  border: 1px solid ${({ theme }) => theme.colors.line.subtle};
  border-radius: 20px;
  padding: 14px 14px 14px 18px;
  margin-bottom: 11px;
  cursor: ${(p) => p.$isOverlay ? 'grabbing' : 'grab'};
  opacity: ${(p) => p.$dragging ? 0.35 : 1};
  touch-action: none;
  user-select: none;
  transition: border-color 160ms, transform 160ms, box-shadow 160ms;
  overflow: hidden;
  &::before {
    content: '';
    position: absolute;
    left: 0;
    top: 18%;
    bottom: 18%;
    width: 3px;
    border-radius: 0 4px 4px 0;
    background: ${({ theme }) => theme.colors.cyan[400]};
    box-shadow: 0 0 14px rgba(46, 242, 200, 0.32);
  }
  &:hover {
    border-color: ${({ theme }) => theme.colors.line.strong};
    transform: translateY(-2px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
  }
`

export const CardTitle = styled.h3`
  margin: 11px 0 6px;
  font-size: 14px;
  line-height: 1.35;
  color: #e7edf5;
`

export const CardText = styled.p`
  margin: 0 0 12px;
  color: #838e9d;
  font-size: 12px;
  line-height: 1.48;
`

export const Priority = styled.span`
  display: inline-flex;
  align-items: center;
  min-height: 24px;
  border: 1px solid;
  border-radius: 999px;
  padding: 3px 9px;
  font-size: 9px;
  font-weight: 850;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  background: ${(p) => p.$priority === 'high' ? 'rgba(255, 94, 94, 0.08)' : p.$priority === 'medium' ? 'rgba(247, 144, 9, 0.08)' : 'rgba(70, 133, 255, 0.08)'};
  border-color: ${(p) => p.$priority === 'high' ? 'rgba(255, 94, 94, 0.28)' : p.$priority === 'medium' ? 'rgba(247, 144, 9, 0.28)' : 'rgba(70, 133, 255, 0.28)'};
  color: ${(p) => p.$priority === 'high' ? '#ff7d7d' : p.$priority === 'medium' ? '#f5ad55' : '#76a3ff'};
`

export const CardFooter = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-top: 1px solid #252b35;
  padding-top: 10px;
  color: #687384;
  font-size: 11px;
`

export const DeleteCardButton = styled.button`
  height: 28px;
  padding: 0 9px;
  border: 1px solid ${({ theme }) => theme.colors.danger.border};
  border-radius: 7px;
  background: ${({ theme }) => theme.colors.danger.tint};
  color: ${({ theme }) => theme.colors.danger.base};
  font-size: 10px;
  font-weight: 800;
  cursor: pointer;
  &:disabled { opacity: 0.6; cursor: wait; }
`

export const MiniAvatar = styled.span`
  width: 26px;
  height: 26px;
  border-radius: 6px;
  background: #202631;
  border: 1px solid #303846;
  display: grid;
  place-items: center;
  color: #adb7c5;
  font-size: 8px;
  font-weight: 800;
`
