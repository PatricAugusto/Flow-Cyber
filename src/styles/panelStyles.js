import styled from 'styled-components'

export const PanelBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 40;
  background: rgba(3, 5, 8, 0.62);
  backdrop-filter: blur(5px);
`

export const LeftDrawer = styled.aside`
  width: min(360px, calc(100vw - 24px));
  height: 100%;
  margin-left: 72px;
  padding: 22px;
  background: rgba(16, 20, 28, 0.94);
  backdrop-filter: blur(18px);
  border-right: 1px solid #29303a;
  box-shadow: 24px 0 70px rgba(0, 0, 0, 0.38);
  @media (max-width: 620px) { margin-left: 0; width: 100%; }
`

export const SearchDrawer = styled.aside`
  width: min(420px, calc(100vw - 96px));
  height: 100%;
  margin-left: 72px;
  padding: 22px;
  background: rgba(16, 20, 28, 0.94);
  backdrop-filter: blur(18px);
  border-right: 1px solid #29303a;
  box-shadow: 24px 0 70px rgba(0, 0, 0, 0.38);
  @media (max-width: 620px) { margin-left: 0; width: 100%; }
`

export const NotificationDrawer = styled.aside`
  width: min(380px, calc(100vw - 96px));
  height: 100%;
  margin-left: 72px;
  padding: 22px;
  background: rgba(16, 20, 28, 0.94);
  backdrop-filter: blur(18px);
  border-right: 1px solid #29303a;
  box-shadow: 24px 0 70px rgba(0, 0, 0, 0.38);
  @media (max-width: 620px) { margin-left: 0; width: 100%; }
`

export const PanelHeader = styled.header`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
`

export const PanelTitle = styled.h2`
  margin: 0;
  font-size: 16px;
`

export const PanelCloseButton = styled.button`
  width: 32px;
  height: 32px;
  border: 1px solid #303844;
  border-radius: 7px;
  background: #171c25;
  color: #9da7b5;
  cursor: pointer;
`

export const BoardList = styled.div`
  display: grid;
  gap: 8px;
`

export const BoardItem = styled.div`
  width: 100%;
  min-height: 58px;
  display: flex;
  align-items: stretch;
  border: 1px solid ${(p) => p.$active ? 'rgba(69, 240, 184, 0.38)' : '#252b35'};
  border-radius: 8px;
  background: ${(p) => p.$active ? 'rgba(69, 240, 184, 0.07)' : '#151922'};
  overflow: hidden;
`

export const BoardSelect = styled.button`
  flex: 1;
  min-width: 0;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border: 0;
  background: transparent;
  color: #dfe6ef;
  text-align: left;
  cursor: pointer;
`

export const BoardName = styled.span`
  display: grid;
  gap: 3px;
  font-size: 13px;
  font-weight: 800;
`

export const BoardDescription = styled.small`
  color: #7f8998;
  font-weight: 500;
`

export const BoardCount = styled.span`
  min-width: 28px;
  height: 28px;
  border-radius: 6px;
  display: grid;
  place-items: center;
  background: #202631;
  color: #9da7b5;
  font-size: 11px;
`

export const CreateForm = styled.form`
  display: grid;
  gap: 10px;
  margin-top: 18px;
  padding-top: 18px;
  border-top: 1px solid #252c37;
`

export const PanelInput = styled.input`
  height: 42px;
  border: 1px solid #303844;
  border-radius: 8px;
  background: #0d1016;
  color: #edf2f7;
  padding: 0 12px;
  outline: none;
`

export const CreateButton = styled.button`
  height: 42px;
  border: 1px solid rgba(69, 240, 184, 0.32);
  border-radius: 8px;
  background: #45f0b8;
  color: #092016;
  font-weight: 800;
  cursor: pointer;
`

export const DeleteButton = styled.button`
  width: 42px;
  border: 0;
  border-left: 1px solid #252b35;
  background: transparent;
  color: #7f8998;
  cursor: pointer;
  &:hover { color: #ff7d7d; background: rgba(255, 94, 94, 0.08); }
`

export const ConfirmationBackdrop = styled(PanelBackdrop)` z-index: 60; `

export const Confirmation = styled.div`
  width: min(420px, calc(100vw - 48px));
  margin: auto;
  padding: 22px;
  background: #11151d;
  border: 1px solid #303844;
  border-radius: 12px;
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.48);
`

export const ConfirmationText = styled.p`
  margin: 8px 0 20px;
  color: #98a2b3;
  font-size: 13px;
  line-height: 1.5;
`

export const ConfirmationActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`

export const CancelButton = styled.button`
  height: 40px;
  padding: 0 14px;
  border: 1px solid #303844;
  border-radius: 8px;
  background: #171c25;
  color: #bdc5cf;
  font-weight: 700;
  cursor: pointer;
`

export const ConfirmDeleteButton = styled.button`
  height: 40px;
  padding: 0 14px;
  border: 1px solid rgba(255, 125, 125, 0.32);
  border-radius: 8px;
  background: #ff7d7d;
  color: #321313;
  font-weight: 800;
  cursor: pointer;
`
