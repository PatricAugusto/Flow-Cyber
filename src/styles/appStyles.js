import styled from 'styled-components'

export const Shell = styled.main`
  position: relative;
  z-index: 1;
  min-height: 100vh;
  margin-left: 72px;
  @media (max-width: 620px) {
    margin-left: 0;
    padding-bottom: 64px;
  }
`

export const SideNav = styled.nav`
  position: fixed;
  inset: 0 auto 0 0;
  z-index: 30;
  width: 72px;
  padding: 14px 10px;
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #0b0e13;
  border-right: 1px solid #20242d;
  backdrop-filter: blur(18px);
  @media (max-width: 620px) {
    inset: auto 0 0 0;
    width: 100%;
    height: 64px;
    padding: 8px 12px;
    flex-direction: row;
    justify-content: space-around;
    border-right: 0;
    border-top: 1px solid #20242d;
  }
`

export const Brand = styled.div`
  margin-bottom: 18px;
  @media (max-width: 620px) { display: none; }
`

export const Shield = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 11px;
  display: grid;
  place-items: center;
  background: linear-gradient(135deg, #172119, #10151a);
  border: 1px solid rgba(69, 240, 184, 0.38);
  color: #45f0b8;
  font-size: 17px;
`

export const SideActions = styled.div`
  display: flex;
  flex: 1;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  @media (max-width: 620px) {
    flex: initial;
    flex-direction: row;
  }
`

export const IconButton = styled.button`
  width: 40px;
  height: 40px;
  border: 1px solid #252a35;
  border-radius: 8px;
  background: #10131a;
  color: #8a94a5;
  cursor: pointer;
  transition: border-color 160ms ease, color 160ms ease, background 160ms ease;
  &:hover {
    border-color: #3a4655;
    color: #edf2f7;
    background: #151922;
  }
`

export const Avatar = styled.div`
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #151922;
  border: 1px solid #2b3340;
  display: grid;
  place-items: center;
  color: #bdc7d5;
  font-size: 12px;
  font-weight: 700;
  @media (max-width: 620px) { display: none; }
`

export const Content = styled.div`
  width: 100%;
  padding: 24px 28px 28px;
  max-width: none;
  @media (max-width: 900px) { padding: 20px 18px 24px; }
  @media (min-width: 1440px) { padding-left: 32px; padding-right: 32px; }
`

export const TitleRow = styled.div`
  display: flex;
  align-items: end;
  justify-content: space-between;
  margin-bottom: 16px;
  gap: 16px;
  @media (max-width: 620px) {
    align-items: flex-start;
    flex-direction: column;
    margin-bottom: 8px;
  }
`

export const Title = styled.h1`
  margin: 0 0 8px;
  font-size: clamp(28px, 3vw, 36px);
  letter-spacing: -1.5px;
  font-weight: 760;
`

export const Subtitle = styled.p`
  margin: 0;
  color: #7f8998;
  font-size: 13px;
  letter-spacing: 0.1px;
`

export const AddButton = styled.button`
  border: 1px solid rgba(69, 240, 184, 0.42);
  border-radius: 8px;
  background: #45f0b8;
  color: #092016;
  height: 42px;
  padding: 0 16px;
  font-weight: 800;
  cursor: pointer;
  box-shadow: 0 12px 32px rgba(69, 240, 184, 0.08);
  transition: transform 160ms ease, filter 160ms ease;
  &:hover { transform: translateY(-1px); filter: brightness(1.04); }
  &:active { transform: translateY(0); }
`

export const ErrorMessage = styled.p`
  margin: 0 0 16px;
  color: #ff7d7d;
  font-size: 13px;
`

export const NavButton = styled(IconButton)`
  position: relative;
  width: 52px;
  color: #bdc5cf;
  font-size: 17px;
  &[aria-pressed='true'] {
    border-color: rgba(69, 240, 184, 0.42);
    background: rgba(69, 240, 184, 0.1);
    color: #45f0b8;
  }
  @media (max-width: 620px) { width: 44px; height: 44px; }
`

export const NavLabel = styled.span`
  position: absolute;
  left: 58px;
  top: 50%;
  transform: translateY(-50%);
  padding: 7px 9px;
  border: 1px solid #303844;
  border-radius: 6px;
  background: #151922;
  color: #dfe6ef;
  font-size: 11px;
  white-space: nowrap;
  opacity: 0;
  pointer-events: none;
  transition: opacity 120ms;
  ${NavButton}:hover & { opacity: 1; }
  @media (max-width: 620px) { display: none; }
`

export const NotificationBadge = styled.span`
  position: absolute;
  right: 5px;
  top: 5px;
  min-width: 16px;
  height: 16px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  background: #45f0b8;
  color: #092016;
  border: 2px solid #10131a;
  font-size: 8px;
  font-weight: 900;
`
