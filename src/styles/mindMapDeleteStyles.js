import styled from 'styled-components'

export const DeleteBackdrop = styled.div`
  position: fixed;
  inset: 0;
  z-index: 80;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(3, 5, 8, 0.78);
  backdrop-filter: blur(8px);
`

export const DeleteDialog = styled.section`
  width: min(420px, 100%);
  padding: 22px;
  border: 1px solid ${({ theme }) => theme.colors.danger.border};
  border-radius: 12px;
  background: ${({ theme }) => theme.colors.bg.overlay};
  box-shadow: 0 24px 80px rgba(0, 0, 0, 0.48);
`

export const RenameDialog = styled(DeleteDialog)`
  border-color: ${({ theme }) => theme.colors.line.strong};
`

export const RenameInput = styled.input`
  width: 100%;
  height: 40px;
  margin-bottom: 16px;
  padding: 0 12px;
  border: 1px solid ${({ theme }) => theme.colors.line.strong};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.bg.elevated};
  color: ${({ theme }) => theme.colors.text.primary};
`

export const DeleteTitle = styled.h2`
  margin: 0 0 8px;
  color: ${({ theme }) => theme.colors.text.strong};
  font-size: 16px;
`

export const DeleteText = styled.p`
  margin: 0 0 20px;
  color: ${({ theme }) => theme.colors.text.secondary};
  font-size: 13px;
  line-height: 1.5;
`

export const DeleteActions = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
`

export const CancelButton = styled.button`
  height: 40px;
  padding: 0 14px;
  border: 1px solid ${({ theme }) => theme.colors.line.strong};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.bg.elevated};
  color: ${({ theme }) => theme.colors.text.primary};
  font-weight: 700;
  cursor: pointer;
`

export const ConfirmButton = styled.button`
  height: 40px;
  padding: 0 14px;
  border: 1px solid ${({ theme }) => theme.colors.danger.border};
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.danger.base};
  color: #321313;
  font-weight: 800;
  cursor: pointer;
  &:disabled {
    opacity: 0.65;
    cursor: wait;
  }
`
