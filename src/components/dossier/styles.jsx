import styled from 'styled-components'

export const Panel = styled.div`
  background: rgba(16, 20, 28, 0.82);
  border: 1px solid #252b35;
  border-radius: 14px;
  backdrop-filter: blur(14px);
`
export const Button = styled.button`
  height: 38px; padding: 0 14px; border-radius: 8px; font-size: 12px; font-weight: 800; cursor: pointer;
  border: 1px solid ${(p) => p.$primary ? 'rgba(69, 240, 184, 0.42)' : '#303844'};
  background: ${(p) => p.$primary ? '#45f0b8' : '#171c25'};
  color: ${(p) => p.$primary ? '#092016' : p.$danger ? '#ff7d7d' : '#bdc5cf'};
  &:hover:not(:disabled) { filter: brightness(1.12); }
  &:disabled { opacity: 0.4; cursor: default; }
`
export const Input = styled.input`
  width: 100%; height: 42px; padding: 0 12px; outline: none;
  border: 1px solid #303844; border-radius: 8px; background: #0d1016; color: #edf2f7;
  &:focus { border-color: #45f0b8; }
`
export const Muted = styled.span` color: #7f8998; font-size: 12px; `
const RingBase = styled.div`
  width: ${(p) => p.$size}px; height: ${(p) => p.$size}px; flex: none;
  display: grid; place-items: center; border-radius: 50%;
  background: conic-gradient(#3ddc97 ${(p) => p.$percent}%, #232a35 0);
  span {
    width: ${(p) => p.$size - 10}px; height: ${(p) => p.$size - 10}px;
    display: grid; place-items: center; border-radius: 50%;
    background: #10141c; font-size: ${(p) => p.$size / 4.5}px; font-weight: 800;
  }
`

export function ProgressRing({ percent, size = 56 }) {
  return (
    <RingBase $percent={percent} $size={size} role="img" aria-label={`${percent}% absorvido`}>
      <span>{percent}%</span>
    </RingBase>
  )
}
